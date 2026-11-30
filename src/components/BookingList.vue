<script setup>
defineProps({
  foglalasok: Array,
  keres: String
})
const emit = defineEmits(['update:keres', 'szerkesztes', 'torles'])
</script>

<template>
  <div>
    <input
      :value="keres"
      @input="emit('update:keres', $event.target.value)"
      type="search"
      class="form-control mb-3"
      placeholder="Keresés vendégnév alapján..."
    >

    <div class="table-responsive">
      <table class="table table-hover align-middle bg-white">
        <thead>
          <tr>
            <th>Azonosító</th>
            <th>Vendég</th>
            <th>Szoba</th>
            <th>Érkezés</th>
            <th>Távozás</th>
            <th>Fő</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="f in foglalasok" :key="f.id">
            <td>{{ f.id }}</td>
            <td>{{ f.vendegNev }}</td>
            <td>{{ f.szobaSzam }}</td>
            <td>{{ f.erkezes }}</td>
            <td>{{ f.tavozas }}</td>
            <td>{{ f.vendegek }}</td>
            <td class="text-end text-nowrap">
              <button class="btn btn-sm btn-outline-primary me-1" @click="emit('szerkesztes', f)">
                Szerkeszt
              </button>
              <button class="btn btn-sm btn-outline-danger" @click="emit('torles', f.id)">
                Töröl
              </button>
            </td>
          </tr>
          <tr v-if="!foglalasok.length">
            <td colspan="7" class="text-center text-muted">Nincs találat.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  </template>

  <style scoped></style>