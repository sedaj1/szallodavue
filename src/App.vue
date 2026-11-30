<script setup>
import { ref } from 'vue';
import { storeToRefs } from 'pinia';
import { hotelState } from './state/hotelState.js';
import NavBar from './components/NavBar.vue';
import RoomFilter from './components/RoomFilter.vue';
import RoomList from './components/RoomList.vue';
import BookingForm from './components/BookingForm.vue';
import BookingList from './components/BookingList.vue';

const state = hotelState();
const { szobak, szobaSzuro, keresettNev, szobaAllapotok, szurtFoglalasok } = storeToRefs(state);

const szerkesztett = ref(null);
const uzenet = ref({ szoveg: '', tipus: '' });

const uzenetMutat = (szoveg, tipus) => {
    uzenet.value = { szoveg, tipus };
    setTimeout(() => {
        uzenet.value = { szoveg: '', tipus: '' };
    }, 3000);
};

const mentes = (adat) => {
    const hiba = szerkesztett.value
        ? state.foglalasModosit(szerkesztett.value.getId(), adat)
        : state.foglalasLetrehoz(adat);

    if (hiba) return uzenetMutat(hiba, 'danger');

    uzenetMutat(szerkesztett.value ? 'Foglalás módosítva.' : 'Új foglalás rögzítve.', 'success');
    szerkesztett.value = null;
};

const torles = (id) => {
    if (!confirm('Biztosan törli a foglalást?')) return;
    state.foglalasTorol(id);
    if (szerkesztett.value?.getId() === id) szerkesztett.value = null;
    uzenetMutat('Foglalás törölve.', 'success');
};
</script>

<template>
    <NavBar />

    <main class="container py-4">
        <div v-if="uzenet.szoveg" :class="`alert alert-${uzenet.tipus}`">
            {{ uzenet.szoveg }}
        </div>

        <section id="szobak" class="mb-5">
            <h2 class="h4 mb-3">Szobák</h2>
            <RoomFilter v-model="szobaSzuro" class="mb-3" />
            <RoomList :szobak="szobaAllapotok" />
        </section>

        <section id="foglalasok" class="mb-5">
            <div class="row g-4">
                <div class="col-lg-5">
                    <h2 class="h4 mb-3">{{ szerkesztett ? 'Foglalás módosítása' : 'Új foglalás' }}</h2>
                    <BookingForm
                        :szobak="szobak"
                        :kezdeti="szerkesztett"
                        @mentes="mentes"
                        @megse="szerkesztett = null"
                    />
                </div>

                <div class="col-lg-7">
                    <h2 class="h4 mb-3">Foglalások</h2>
                    <BookingList
                        v-model:keres="keresettNev"
                        :foglalasok="szurtFoglalasok"
                        @szerkesztes="szerkesztett = $event"
                        @torles="torles"
                    />
                </div>
            </div>
        </section>
    </main>
</template>
