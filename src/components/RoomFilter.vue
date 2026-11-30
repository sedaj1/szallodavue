<script setup>
const props = defineProps({ modelValue: Object });
const emit = defineEmits(['update:modelValue']);

const valtoz = (mezo, ertek) => {
    emit('update:modelValue', { ...props.modelValue, [mezo]: ertek });
};
</script>

<template>
    <div class="card card-body">
        <div class="row g-3 align-items-end">
            <div class="col-md-3">
                <label class="form-label">Érkezés</label>
                <input type="date" class="form-control" :value="modelValue.erkezes"
                    @input="valtoz('erkezes', $event.target.value)">
            </div>
            <div class="col-md-3">
                <label class="form-label">Távozás</label>
                <input type="date" class="form-control" :value="modelValue.tavozas"
                    @input="valtoz('tavozas', $event.target.value)">
            </div>
            <div class="col-md-3">
                <label class="form-label">Szobatípus</label>
                <select class="form-select" :value="modelValue.tipus"
                    @change="valtoz('tipus', $event.target.value)">
                    <option value="">Mind</option>
                    <option value="egyágyas">Egyágyas</option>
                    <option value="kétágyas">Kétágyas</option>
                    <option value="lakosztály">Lakosztály</option>
                </select>
            </div>
            <div class="col-md-3">
                <div class="form-check">
                    <input id="csakSzabad" class="form-check-input" type="checkbox"
                        :checked="modelValue.csakSzabad"
                        @change="valtoz('csakSzabad', $event.target.checked)">
                    <label class="form-check-label" for="csakSzabad">Csak szabad szobák</label>
                </div>
            </div>
        </div>
    </div>
</template>
<style scoped></style>