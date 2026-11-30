import { defineStore } from 'pinia';
import { ref, shallowRef, computed, watch } from 'vue';
import { szobaAdatok, kezdetiFoglalasok } from '../data/hotelData.js';
import Szoba from '../classes/Szoba.js';
import Foglalas from '../classes/Foglalas.js';

const KULCS = 'szalloda-foglalasok';

export const hotelState = defineStore('hotelState', () => {
    const szobak = shallowRef(szobaAdatok.map(s => new Szoba(s.szam, s.tipus, s.ferohely, s.ar)));

    const mentett = localStorage.getItem(KULCS);
    const kezdeti = mentett ? JSON.parse(mentett) : kezdetiFoglalasok;
    const foglalasok = shallowRef(kezdeti.map(o => Foglalas.fromObject(o)));

    const szobaSzuro = ref({ erkezes: '', tavozas: '', tipus: '', csakSzabad: false });
    const keresettNev = ref('');

    watch(foglalasok, (lista) => {
        localStorage.setItem(KULCS, JSON.stringify(lista.map(f => f.getAdatok())));
    });

    const kovetkezoId = () => {
        const szamok = foglalasok.value.map(f => Number(f.getId().slice(1)));
        return 'F' + (Math.max(1005, ...szamok) + 1);
    };

    const szabadE = (szobaSzam, erkezes, tavozas, kivetelId = null) => {
        if (!erkezes || !tavozas) return true;
        return !foglalasok.value.some(f =>
            f.getSzobaSzam() === szobaSzam &&
            f.getId() !== kivetelId &&
            f.atfed(erkezes, tavozas)
        );
    };

    const ellenoriz = (adat, kivetelId = null) => {
        const vendegek = Number(adat.vendegek);
        if (!adat.vendegNev.trim() || !adat.szobaSzam || !adat.erkezes || !adat.tavozas || vendegek < 1) {
            return 'Minden mező kitöltése kötelező.';
        }
        if (adat.erkezes >= adat.tavozas) {
            return 'Az érkezés dátumának korábbinak kell lennie a távozásnál.';
        }
        const szoba = szobak.value.find(sz => sz.getSzam() === adat.szobaSzam);
        if (!szoba) return 'Nincs ilyen szoba.';
        if (vendegek > szoba.getFerohely()) {
            return `Ebben a szobában legfeljebb ${szoba.getFerohely()} vendég szállhat meg.`;
        }
        if (!szabadE(adat.szobaSzam, adat.erkezes, adat.tavozas, kivetelId)) {
            return 'A szoba erre az időszakra már foglalt.';
        }
        return '';
    };

    const foglalasLetrehoz = (adat) => {
        const hiba = ellenoriz(adat);
        if (hiba) return hiba;
        const uj = new Foglalas(kovetkezoId(), adat.vendegNev, adat.szobaSzam, adat.erkezes, adat.tavozas, Number(adat.vendegek));
        foglalasok.value = [...foglalasok.value, uj];
        return '';
    };

    const foglalasModosit = (id, adat) => {
        const hiba = ellenoriz(adat, id);
        if (hiba) return hiba;
        foglalasok.value = foglalasok.value.map(f =>
            f.getId() === id
                ? new Foglalas(id, adat.vendegNev, adat.szobaSzam, adat.erkezes, adat.tavozas, Number(adat.vendegek))
                : f
        );
        return '';
    };

    const foglalasTorol = (id) => {
        foglalasok.value = foglalasok.value.filter(f => f.getId() !== id);
    };

    const szurtFoglalasok = computed(() => {
        const nev = keresettNev.value.trim().toLowerCase();
        return foglalasok.value
            .filter(f => f.getVendegNev().toLowerCase().includes(nev))
            .sort((a, b) => a.getErkezes().localeCompare(b.getErkezes()));
    });

    const szobaAllapotok = computed(() => {
        const sz = szobaSzuro.value;
        return szobak.value
            .filter(s => !sz.tipus || s.getTipus() === sz.tipus)
            .map(s => ({ szoba: s, szabad: szabadE(s.getSzam(), sz.erkezes, sz.tavozas) }))
            .filter(s => !sz.csakSzabad || s.szabad);
    });

    return {
        szobak,
        foglalasok,
        szobaSzuro,
        keresettNev,
        szobaAllapotok,
        szurtFoglalasok,
        foglalasLetrehoz,
        foglalasModosit,
        foglalasTorol
    };
});
