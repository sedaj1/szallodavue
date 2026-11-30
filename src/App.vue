<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'
import RoomFilter from './components/RoomFilter.vue'
import RoomList from './components/RoomList.vue'
import BookingForm from './components/BookingForm.vue'
import BookingList from './components/BookingList.vue'
import {
  szobaSzuro,
  keresettNev,
  szobaAllapotok,
  szurtFoglalasok,
  foglalasLetrehoz,
  foglalasModosit,
  foglalasTorol
} from './store.js'

const szerkesztett = ref(null)
const uzenet = ref({ szoveg: '', tipus: '' })

function uzenetMutat(szoveg, tipus) {
  uzenet.value = { szoveg, tipus }
  setTimeout(() => {
    uzenet.value = { szoveg: '', tipus: '' }
  }, 3000)
}

function mentes(adat) {
  const hiba = szerkesztett.value
    ? foglalasModosit(szerkesztett.value.id, adat)
    : foglalasLetrehoz(adat)

  if (hiba) return uzenetMutat(hiba, 'danger')

  uzenetMutat(szerkesztett.value ? 'Foglalás módosítva.' : 'Új foglalás rögzítve.', 'success')
  szerkesztett.value = null
}

function torles(id) {
  if (!confirm('Biztosan törli a foglalást?')) return
  foglalasTorol(id)
  if (szerkesztett.value?.id === id) szerkesztett.value = null
  uzenetMutat('Foglalás törölve.', 'success')
}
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
          <BookingForm :kezdeti="szerkesztett" @mentes="mentes" @megse="szerkesztett = null" />
        </div>

        <div class="col-lg-7">
          <h2 class="h4 mb-3">Foglalások</h2>
          <BookingList v-model:keres="keresettNev" :foglalasok="szurtFoglalasok" @szerkesztes="szerkesztett = $event"
            @torles="torles" />
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped></style>