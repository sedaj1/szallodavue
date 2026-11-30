<script setup>
import { ref, watch } from 'vue'
import { szobak } from '../store.js'

const props = defineProps({
  kezdeti: { type: Object, default: null }
})
const emit = defineEmits(['mentes', 'megse'])

const ures = { vendegNev: '', szobaSzam: '', erkezes: '', tavozas: '', vendegek: 1 }
const urlap = ref({ ...ures })

watch(() => props.kezdeti, (ertek) => {
  urlap.value = ertek ? { ...ertek } : { ...ures }
}, { immediate: true })

function kuldes() {
  emit('mentes', { ...urlap.value })
}
</script>

<template>
  <form class="card card-body" @submit.prevent="kuldes">
    <div class="mb-3">
      <label class="form-label">Vendég neve</label>
      <input v-model.trim="urlap.vendegNev" type="text" class="form-control" required>
    </div>

    <div class="mb-3">
      <label class="form-label">Szoba</label>
      <select v-model="urlap.szobaSzam" class="form-select" required>
        <option value="" disabled>Válasszon szobát</option>
        <option v-for="sz in szobak" :key="sz.szam" :value="sz.szam">
          {{ sz.szam }} – {{ sz.tipus }} ({{ sz.ferohely }} fő)
        </option>
      </select>
    </div>

    <div class="row">
      <div class="col-md-6 mb-3">
        <label class="form-label">Érkezés</label>
        <input v-model="urlap.erkezes" type="date" class="form-control" required>
      </div>
      <div class="col-md-6 mb-3">
        <label class="form-label">Távozás</label>
        <input v-model="urlap.tavozas" type="date" class="form-control" required>
      </div>
    </div>

    <div class="mb-3">
      <label class="form-label">Vendégek száma</label>
      <input v-model.number="urlap.vendegek" type="number" min="1" class="form-control" required>
    </div>

    <div class="d-flex gap-2">
      <button type="submit" class="btn btn-success">
        {{ kezdeti ? 'Mentés' : 'Foglalás rögzítése' }}
      </button>
      <button v-if="kezdeti" type="button" class="btn btn-outline-secondary" @click="emit('megse')">
        Mégse
      </button>
    </div>
  </form>
</template>

<style scoped></style>