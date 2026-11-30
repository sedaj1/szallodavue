<script setup>
defineProps({ szobak: Array })
</script>


<template>
  <div class="row g-3">
    <div v-for="sz in szobak" :key="sz.szam" class="col-6 col-md-4 col-xl-3">
      <div class="card h-100 shadow-sm" :class="sz.szabad ? 'border-success' : 'border-danger'">
        <div class="card-body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h3 class="h5 mb-0">{{ sz.szam }}</h3>
            <span class="badge" :class="sz.szabad ? 'text-bg-success' : 'text-bg-danger'">
              {{ sz.szabad ? 'Szabad' : 'Foglalt' }}
            </span>
          </div>
          <p class="mb-1 text-capitalize">{{ sz.tipus }}</p>
          <p class="mb-1 small">{{ sz.ferohely }} fő</p>
          <p class="fw-semibold mb-0">{{ sz.ar.toLocaleString('hu-HU') }} Ft / éj</p>
        </div>
      </div>
    </div>
    <p v-if="!szobak.length" class="text-muted">Nincs a szűrésnek megfelelő szoba.</p>
  </div>
</template>

<style scoped></style>