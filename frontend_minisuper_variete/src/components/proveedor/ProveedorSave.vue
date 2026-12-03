<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Button, Dialog, InputText } from 'primevue'
import http from '@/plugins/axios'
import type { Proveedor } from '@/models/proveedor'

const ENDPOINT = 'proveedores'

const props = defineProps<{
  mostrar: boolean
  proveedor: Proveedor | null
  modoEdicion: boolean
}>()
const limitar = (e: Event) => {
  const input = e.target as HTMLInputElement;
  if (input.value.length > 15) {
    input.value = input.value.slice(0, 15);
    input.dispatchEvent(new Event('input')); // <-- Esto actualiza el v-model solo
  }
};
const dialogVisible = computed({
  get: () => props.mostrar,
  set: (value) => {
    if (!value) emit('close')
  },
})
const emit = defineEmits<{
  (e: 'guardar'): void
  (e: 'close'): void
}>()

const form = ref({
  nitCi: '',
  nombres: '',
  razonSocial: '',
  telefono: '',
  direccion: '',
  email: '',
})

watch(
  () => props.mostrar,
  (visible) => {
    if (visible) {
      if (props.modoEdicion && props.proveedor) {
        form.value = {
          nitCi: props.proveedor.nitCi ?? '',
          nombres: props.proveedor.nombres ?? '',
          razonSocial: props.proveedor.razonSocial ?? '',
          telefono: props.proveedor.telefono ?? '',
          direccion: props.proveedor.direccion ?? '',
          email: props.proveedor.email ?? '',
        }
      } else {
        resetForm()
      }
    }
  },
)

function resetForm() {
  form.value = {
    nitCi: '',
    nombres: '',
    razonSocial: '',
    telefono: '',
    direccion: '',
    email: '',
  }
}

async function handleSave() {
  try {
    if (!form.value.nitCi?.trim()) {
      alert('El NIT/CI es obligatorio')
      return
    }
    if (!form.value.nombres?.trim()) {
      alert('Los nombres son obligatorios')
      return
    }
    if (!form.value.razonSocial?.trim()) {
      alert('Los razonSocial son obligatorios')
      return
    }
    if (!form.value.telefono?.trim()) {
      alert('El teléfono es obligatorio')
      return
    }
    if (!form.value.direccion?.trim()) {
      alert('La dirección es obligatoria')
      return
    }
    if (!form.value.email?.trim()) {
      alert('El email es obligatorio')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.value.email)) {
      alert('El email no tiene un formato válido')
      return
    }

    const body = {
      nitCi: form.value.nitCi.trim(),
      nombres: form.value.nombres.trim(),
      razonSocial: form.value.razonSocial.trim(),
      telefono: form.value.telefono.trim(),
      direccion: form.value.direccion.trim(),
      email: form.value.email.trim().toLowerCase(),
    }

    if (props.modoEdicion && props.proveedor) {
      await http.patch(`${ENDPOINT}/${props.proveedor.id}`, body)
    } else {
      await http.post(ENDPOINT, body)
    }

    emit('guardar')
    emit('close')
    resetForm()
  } catch (error: unknown) {
    const data = (error as { response?: { data?: { message?: string | string[] } } })?.response
      ?.data
    const mensaje =
      (Array.isArray(data?.message) ? data.message.join(', ') : data?.message) ||
      'Error al guardar el proveedor'
    alert(mensaje)
  }
}
</script>

<template>
  <Dialog
    v-model:visible="dialogVisible"
    :header="props.modoEdicion ? 'Editar Proveedor' : 'Nuevo Proveedor'"
    :style="{ width: '40rem' }"
    modal
    :closable="true"
    @hide="emit('close')"
  >
    <div class="flex flex-column gap-3">
      <div class="flex flex-column gap-2">
        <label for="nitCi" class="font-semibold">NIT / CI *</label>
        <InputText
          id="nitCi"
          v-model="form.nitCi"
          maxlength="15" autocomplete="off" @keypress="!/[0-9]/.test($event.key) && $event.preventDefault()"
        />
      </div>

      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-1">
          <label for="nombres" class="font-semibold">Nombres *</label>
          <InputText id="nombres" v-model="form.nombres" maxlength="50" autocomplete="off" />
        </div>
        <div class="flex flex-column gap-2 flex-1">
          <label for="razonSocial" class="font-semibold">Razon solial </label>
          <InputText
            id="razonSocial"
            v-model="form.razonSocial"
            maxlength="50"
            autocomplete="off"
          />
        </div>
      </div>

      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-1">
          <label for="telefono" class="font-semibold">Teléfono </label>
          <InputText id="telefono" v-model="form.telefono" maxlength="20" autocomplete="off"  @keypress="!/[0-9]/.test($event.key) && $event.preventDefault()"/>
        </div>
        <div class="flex flex-column gap-2 flex-1">
          <label for="email" class="font-semibold">Email </label>
          <InputText
            id="email"
            v-model="form.email"
            type="email"
            maxlength="30"
            autocomplete="off"
          />
        </div>
      </div>

      <div class="flex flex-column gap-2">
        <label for="direccion" class="font-semibold">Dirección </label>
        <InputText id="direccion" v-model="form.direccion" maxlength="50" autocomplete="off" />
      </div>
    </div>

    <div class="flex justify-end gap-2 mt-4">
      <Button
        type="button"
        label="Cancelar"
        icon="pi pi-times"
        severity="secondary"
        @click="dialogVisible = false"
      />
      <Button type="button" label="Guardar" icon="pi pi-save" @click="handleSave" />
    </div>
  </Dialog>
</template>

<style scoped></style>
