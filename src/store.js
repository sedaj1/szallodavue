import { ref, computed } from 'vue'

export const szobak = ref([
  { szam: '101', tipus: 'egyágyas', ferohely: 1, ar: 18900 },
  { szam: '102', tipus: 'kétágyas', ferohely: 2, ar: 24500 },
  { szam: '103', tipus: 'kétágyas', ferohely: 2, ar: 25900 },
  { szam: '104', tipus: 'egyágyas', ferohely: 1, ar: 19500 },
  { szam: '201', tipus: 'kétágyas', ferohely: 2, ar: 26000 },
  { szam: '202', tipus: 'lakosztály', ferohely: 4, ar: 54000 },
  { szam: '203', tipus: 'lakosztály', ferohely: 4, ar: 59000 },
  { szam: '204', tipus: 'kétágyas', ferohely: 2, ar: 27000 }
])

export const foglalasok = ref([
  { id: 'F1001', vendegNev: 'Kovács Anna', szobaSzam: '101', erkezes: '2026-12-02', tavozas: '2026-12-05', vendegek: 1 },
  { id: 'F1002', vendegNev: 'Nagy Bence', szobaSzam: '103', erkezes: '2026-12-04', tavozas: '2026-12-08', vendegek: 2 },
  { id: 'F1003', vendegNev: 'Szabó család', szobaSzam: '202', erkezes: '2026-12-10', tavozas: '2026-12-14', vendegek: 4 },
  { id: 'F1004', vendegNev: 'Tóth Eszter', szobaSzam: '104', erkezes: '2026-12-16', tavozas: '2026-12-19', vendegek: 1 },
  { id: 'F1005', vendegNev: 'Varga Dániel', szobaSzam: '203', erkezes: '2026-12-20', tavozas: '2026-12-27', vendegek: 3 }
])

let kovetkezoSorszam = 1006

export const szobaSzuro = ref({ erkezes: '', tavozas: '', tipus: '', csakSzabad: false })
export const keresettNev = ref('')

function szabadE(szobaSzam, erkezes, tavozas, kivetelId = null) {
  if (!erkezes || !tavozas) return true
  return !foglalasok.value.some(f =>
    f.szobaSzam === szobaSzam &&
    f.id !== kivetelId &&
    erkezes < f.tavozas &&
    tavozas > f.erkezes
  )
}

function ellenoriz(adat, kivetelId = null) {
  const vendegek = Number(adat.vendegek)
  if (!adat.vendegNev.trim() || !adat.szobaSzam || !adat.erkezes || !adat.tavozas || vendegek < 1) {
    return 'Minden mező kitöltése kötelező.'
  }
  if (adat.erkezes >= adat.tavozas) {
    return 'Az érkezés dátumának korábbinak kell lennie a távozásnál.'
  }
  const szoba = szobak.value.find(sz => sz.szam === adat.szobaSzam)
  if (!szoba) return 'Nincs ilyen szoba.'
  if (vendegek > szoba.ferohely) {
    return `Ebben a szobában legfeljebb ${szoba.ferohely} vendég szállhat meg.`
  }
  if (!szabadE(adat.szobaSzam, adat.erkezes, adat.tavozas, kivetelId)) {
    return 'A szoba erre az időszakra már foglalt.'
  }
  return ''
}

export function foglalasLetrehoz(adat) {
  const hiba = ellenoriz(adat)
  if (hiba) return hiba
  foglalasok.value.push({ id: 'F' + kovetkezoSorszam++, ...adat, vendegek: Number(adat.vendegek) })
  return ''
}

export function foglalasModosit(id, adat) {
  const hiba = ellenoriz(adat, id)
  if (hiba) return hiba
  const i = foglalasok.value.findIndex(f => f.id === id)
  foglalasok.value[i] = { id, ...adat, vendegek: Number(adat.vendegek) }
  return ''
}

export function foglalasTorol(id) {
  foglalasok.value = foglalasok.value.filter(f => f.id !== id)
}

export const szurtFoglalasok = computed(() => {
  const nev = keresettNev.value.trim().toLowerCase()
  return foglalasok.value
    .filter(f => f.vendegNev.toLowerCase().includes(nev))
    .sort((a, b) => a.erkezes.localeCompare(b.erkezes))
})

export const szobaAllapotok = computed(() => {
  const sz = szobaSzuro.value
  return szobak.value
    .filter(s => !sz.tipus || s.tipus === sz.tipus)
    .map(s => ({ ...s, szabad: szabadE(s.szam, sz.erkezes, sz.tavozas) }))
    .filter(s => !sz.csakSzabad || s.szabad)
})