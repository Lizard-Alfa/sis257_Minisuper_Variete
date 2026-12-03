<script setup lang="ts">
import { computed, ref } from 'vue'
import http from '@/plugins/axios'
import {
  Button,
  DatePicker,
  Dialog,
  InputNumber,
  InputText,
} from 'primevue'

const ENDPOINT = 'promociones'
const props = defineProps<{ mostrar: boolean }>()

const emit = defineEmits<{
  (e: 'guardar'): void
  (e: 'close'): void
}>()

const dialogVisible = computed({
  get: () => props.mostrar,
  set: (value) => {
    if (!value) emit('close')
  },
})

const nombre = ref<string>('')
const descuento = ref<number | null>(10)
const fechaInicio = ref<Date | null>(null)
const fechaFin = ref<Date | null>(null)

const mostrarResultado = ref<boolean>(false)
const resultado = ref<{
  aplicados: number
  omitidos: { id: number; codigo: string; nombre: string }[]
} | null>(null)

// YYYY-MM-DD con la fecha local (evita el corrimiento de día de toISOString)
function formatearFecha(f: Date): string {
  const y = f.getFullYear()
  const m = String(f.getMonth() + 1).padStart(2, '0')
  const d = String(f.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

async function handleSave() {
  if (!nombre.value.trim()) return alert('El nombre es obligatorio')
  if (!descuento.value || descuento.value < 1 || descuento.value > 100)
    return alert('El descuento debe estar entre 1 y 100')
  if (!fechaInicio.value || !fechaFin.value) return alert('Selecciona fecha de inicio y fin')
  if (fechaFin.value < fechaInicio.value)
    return alert('La fecha fin no puede ser menor que la fecha inicio')

  try {
    const body: {
      nombre: string
      descuento: number
      fechaInicio: string
      fechaFin: string
      aplicarATodos: boolean
      idProductos?: number[]
    } = {
      nombre: nombre.value.trim(),
      descuento: descuento.value!,
      fechaInicio: formatearFecha(fechaInicio.value!),
      fechaFin: formatearFecha(fechaFin.value!),
      aplicarATodos: true,
    }
    await http.post(ENDPOINT, body).then((res) => res.data)
    emit('guardar')
    emit('close')

  } catch (error: unknown) {
    const data = (error as { response?: { data?: { omitidos?: { id: number; codigo: string; nombre: string }[]; aplicados?: number; message?: string | string[] } } })?.response?.data
    const msg = data?.message
    alert(Array.isArray(msg) ? msg.join('\n') : (msg as string) || 'Error al guardar la promoción')
  }
}
</script>

<template>
  <Dialog v-model:visible="dialogVisible" header="Nueva Promoción" :style="{ width: '45rem' }" modal :closable="true"
    @hide="emit('close')">

    <div class="flex flex-column gap-3">
      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-2">
          <label for="nombre" class="font-semibold">Nombre *</label>
          <InputText id="nombre" v-model="nombre" :maxlength="50" autocomplete="off" />
        </div>
        <div class="flex flex-column gap-2 flex-1">
          <label for="descuento" class="font-semibold">Descuento (%) *</label>
          <InputNumber inputId="descuento" v-model="descuento" suffix="%" :min="1" :max="100" class="w-full" />
        </div>
      </div>

      <!-- se valido limite d fechas -->
      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-1">
          <label for="fechaInicio" class="font-semibold">Fecha inicio *</label>
          <DatePicker inputId="fechaInicio" v-model="fechaInicio" dateFormat="dd/mm/yy" showIcon class="w-full"
            appendTo="body" :minDate="new Date()" />
        </div>
        <div class="flex flex-column gap-2 flex-1">
          <label for="fechaFin" class="font-semibold">Fecha fin *</label>
          <DatePicker inputId="fechaFin" v-model="fechaFin" dateFormat="dd/mm/yy" :minDate="fechaInicio ?? undefined"
            showIcon class="w-full" appendTo="body" />
        </div>
      </div>
    </div>

    <!-- cambio por errores primve vue uso de div y botones-->
    <template #footer>
      <Button label="Cancelar" icon="pi pi-times" severity="secondary" @click="dialogVisible = false" />
      <Button label="Guardar" icon="pi pi-check" @click="handleSave" />
    </template>
  </Dialog>

  <!-- Resultado: productos que se omitieron por tener otra promo -->
  <Dialog v-model:visible="mostrarResultado" header="Productos omitidos" :style="{ width: '30rem' }" modal
    :transitionOptions="{ enterFromClass: '', enterActiveClass: '', leaveToClass: '', leaveActiveClass: '' }">

    <p v-if="resultado?.aplicados">
      Promoción creada en <strong>{{ resultado?.aplicados }}</strong> producto(s).
    </p>
    <p>
      Estos productos <strong>no se incluyeron</strong> porque ya tienen otra promoción en esas
      fechas:
    </p>
    <ul style="max-height: 14rem; overflow-y: auto">
      <li v-for="o in resultado?.omitidos" :key="o.id">{{ o.codigo }} - {{ o.nombre }}</li>
    </ul>
    <div class="flex justify-end mt-3">
      <Button label="Entendido" @click="mostrarResultado = false" />
    </div>
  </Dialog>
</template>

<style scoped>
:deep(.p-inputtext) {
  color: #121212 !important;
}

:deep(.p-inputnumber-input) {
  color: #0c0c0c !important;
}
</style>