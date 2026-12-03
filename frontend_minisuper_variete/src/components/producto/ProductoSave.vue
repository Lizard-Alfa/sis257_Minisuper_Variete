<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { Button, Dialog, InputNumber, InputText, Select, Label } from 'primevue'
import http from '@/plugins/axios'
import type { Producto } from '@/models/producto'
import type { Categoria } from '@/models/categoria'
import type { Proveedor } from '@/models/proveedor'

const ENDPOINT = 'productos'
const props = defineProps<{
  mostrar: boolean
  producto: Producto | null
  modoEdicion: boolean
}>()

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

const form = ref<Producto>({} as Producto)
watch(
  () => props.producto,
  (newVal) => {
    if (newVal) {
      form.value = {
        ...newVal,
        categoria: { ...newVal.categoria },
        proveedor: { ...newVal.proveedor },
      }
    } else {
      form.value = {} as Producto
    }
  },
)

const unidadesMedida = [
  { label: 'Unidad', value: 'Unidad' },
  { label: 'Kilogramo (kg)', value: 'kg' },
  { label: 'Gramo (g)', value: 'g' },
  { label: 'Litro (L)', value: 'L' },
  { label: 'Mililitro (ml)', value: 'ml' },
  { label: 'Metro (m)', value: 'm' },
  { label: 'Caja', value: 'Caja' },
  { label: 'Paquete', value: 'Paquete' },
]
const categorias = ref<Categoria[]>([])
const proveedores = ref<Proveedor[]>([])

async function obtenerCategorias() {
  categorias.value = await http.get('categorias').then((res) => res.data)
}

async function obtenerProveedores() {
  proveedores.value = await http.get('proveedores').then((res) => res.data)
}
watch(
  () => props.mostrar,
  (nuevoValor) => {
    if (nuevoValor) {
      obtenerCategorias()
      obtenerProveedores()

      if (props.producto?.id) {
        form.value = {
          ...props.producto,
          categoria: { ...props.producto.categoria },
          proveedor: { ...props.producto.proveedor },
        }
      } else {
        form.value = {
          stock: 0,
          categoria: { id: 0 },
          proveedor: { id: 0 },
        } as Producto
      }
    }
  },
)
async function handleSave() {
  try {
    const body = {
      codigo: form.value.codigo ?? '',
      nombre: form.value.nombre ?? '',
      idCategoria: form.value.categoria.id ,
      idProveedor: form.value.proveedor.id ,
      imagen: form.value.imagen ?? '',
      unidadMedida: form.value.unidadMedida,
      stock: Number(form.value.stock) || 0,
      stockMinimo: Number(form.value.stockMinimo) || 0,
      precio: Number(form.value.precio) || 0,
      precioDescuento: Number(form.value.precioDescuento) || 0,
    }
    if (props.modoEdicion) {
      await http.patch(`${ENDPOINT}/${form.value.id}`, body)
    } else {
      await http.post(ENDPOINT, body)
    }
    emit('guardar')
    emit('close')
    form.value = {} as Producto
  } catch (error: unknown) {
    const data = (error as { response?: { data?: { message?: string } } })?.response?.data
    alert(data?.message || 'Error al guardar el producto')
  }
}

</script>

<template>
  <Dialog v-model:visible="dialogVisible" :header="props.modoEdicion ? 'Editar Producto' : 'Nuevo Producto'"
    :style="{ width: '40rem' }" modal :closable="true" @hide="emit('close')">

    <div class="flex flex-column gap-3">
      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-1">
          <Label for="codigo" class="font-semibold">Código *</Label>
          <InputText id="codigo" v-model="form.codigo" :maxlength="10" autocomplete="off"
            @input="form.codigo = form.codigo.toUpperCase()" />
        </div>
        <div class="flex flex-column gap-2 flex-2">
          <label for="nombre" class="font-semibold">Nombre *</label>
          <InputText id="nombre" v-model="form.nombre" :maxlength="100" autocomplete="off" />
        </div>
      </div>

      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-1">
          <label for="categoria" class="font-semibold">Categoría *</label>
          <Select id="categoria" v-model="form.categoria.id" :options="categorias" optionLabel="nombre"
            optionValue="id" placeholder="Seleccione una categoria" appendTo="self" />
        </div>
        <!-- 167 se hizo la correccion del select -->
        <div class="flex flex-column gap-2 flex-1">
          <label for="proveedor" class="font-semibold">Proveedor (opcional)</label>
          <Select id="proveedor" v-model="form.proveedor.id" :options="proveedores" optionLabel="nombres"
            optionValue="id" placeholder="Seleccione un proveedor" class="w-full" appendTo="self" />
        </div>
      </div>

      <div class="flex flex-column gap-2">
        <label for="imagen" class="font-semibold">URL de Imagen (opcional)</label>
        <InputText id="imagen" v-model="form.imagen" placeholder="https://ejemplo.com/imagen.jpg" autocomplete="off"
          :maxlength="500" />
        <small v-if="form.imagen" class="text-color-secondary">
          Vista previa:
          <img :src="form.imagen" alt="Vista previa" style="
                width: 80px;
                height: 80px;
                object-fit: cover;
                border-radius: 4px;
                margin-top: 5px;
              " @error="($event.target as HTMLImageElement).style.display = 'none'" />
        </small>
      </div>

      <div class="flex flex-column gap-2 flex-1">
        <label for="unidadMedida" class="font-semibold">Unidad de Medida *</label>
        <Select id="unidadMedida" v-model="form.unidadMedida" :options="unidadesMedida" optionLabel="label"
          optionValue="value" placeholder="Seleccione una unidad" class="w-full" :maxlength="50" appendTo="self" />
      </div>

      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-1">
          <label for="stock" class="font-semibold">Stock *</label>
          <InputNumber id="stock" v-model="form.stock" class="w-full" :min="0" placeholder="0" />
        </div>

      </div>

      <div class="flex gap-3">
        <div class="flex flex-column gap-2 flex-1">
          <label for="precio" class="font-semibold">Precio (Bs.) *</label>
          <InputNumber inputId="precio" v-model="form.precio" :minFractionDigits="2" :min="0" locale="es-BO"
            class="w-full" placeholder="0,00" />
        </div>
      </div>
    </div>

    <div class="flex justify-end gap-2 mt-4">
      <Button type="button" label="Cancelar" icon="pi pi-times" severity="secondary" @click="dialogVisible = false" />
      <Button type="button" label="Guardar" icon="pi pi-save" @click="handleSave" />
    </div>
  </Dialog>
</template>

<style scoped>
:deep(.p-select-label) {
  color: #131313 !important;
}

:deep(.p-select-option) {
  color: #413f3f !important;
}

:deep(.p-inputtext) {
  color: #121212 !important;
}

:deep(.p-inputnumber-input) {
  color: #0c0c0c !important;
}
</style>
