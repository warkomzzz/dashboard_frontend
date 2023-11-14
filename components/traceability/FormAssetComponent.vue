<script setup lang="ts">
import { IconCameraPlus } from '@tabler/icons-vue';
import InputComponentVue from '@/components/shared/InputComponent.vue';
import LabelComponentVue from '@/components/shared/LabelComponent.vue';
import type { IForm } from '~~/interfaces/asset';
import BaseButton from '@/components/shared/BaseButton.vue';
import { useAsset } from '@/composables/useAsset';

interface Props {
  asset: IForm;
  edit: boolean;
  id?: string;
}

interface Emits {
  (e: 'asset', asset: any): void;
}

const props = defineProps<Props>();
const emits = defineEmits<Emits>();

const form = ref(props.asset);

const { client } = useClient();

const TYPES = [
  { label: 'Seleccionar', value: '0' },
  { label: 'Activo', value: 'asset' },
  { label: 'Componente', value: 'component' },
  { label: 'Planta', value: 'plant' },
];

const STATUS = [
  { label: 'Seleccionar', value: '0' },
  { label: 'Activo', value: 'active' },
  { label: 'Mantenimiento', value: 'maintenence' },
  { label: 'Inactivo', value: 'inactive' },
];

const { assets, assetAddMutation } = useAssets();

const router = useRouter();

const filteredAsset = computed(() => {
  return assets.value?.filter(
    (asset) =>
      asset.location === form.value.location && asset.category === 'asset',
  );
});

const addAsset = () => {
  assetAddMutation(form.value).then(() => {
    router.push('/trazabilidad-y-gestion-activos');
  });
};

const { updateAssetMutation } = useAsset(props.id as string) || {};
const updateAsset = () => {
  updateAssetMutation(form.value).then(() => {
    router.push('/trazabilidad-y-gestion-activos');
  });
};
</script>

<template>
  <div class="flex min-h-[calc(100vh-155px)]">
    <section class="p-4 border-r-2 text-primary text-sm text-center">
      <!--Cambiar o agregar Foto de activo -->
      <div class="relative">
        <!-- image of no photo -->
        <img src="https://via.placeholder.com/150" alt="No photo" />
        <button class="rounded-full border-2 p-2 absolute bottom-0 right-0">
          <IconCameraPlus />
        </button>
      </div>
      <span class="text-xs"
        >Fuera de servicio: {{ form.enabled ? 'No' : 'Si' }}</span
      >
      <div class="flex items-center justify-center gap-4">
        <span class="text-center block">Habilitado</span>
        <el-switch v-model="form.enabled" />
      </div>
    </section>
    <section class="flex-1">
      <div class="flex flex-col p-4 pb-0">
        <LabelComponentVue for="category">
          <template #name>
            <span>Categoria</span>
          </template>
        </LabelComponentVue>
        <el-select v-model="form.category" class="">
          <el-option
            v-for="item in TYPES"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </div>
      <div
        v-if="form.category === 'asset' || form.category === 'component'"
        class="flex flex-col gap-4 p-4"
      >
        <div class="flex gap-4">
          <div class="w-full">
            <LabelComponentVue for="name">
              <template #name>
                <span>Nombre</span>
              </template>
            </LabelComponentVue>
            <InputComponentVue
              id="name"
              v-model="form.name"
              placeholder="Nombre"
            />
          </div>
          <div class="w-full">
            <LabelComponentVue for="serial">
              <template #name>
                <span>Numero de serie</span>
              </template>
            </LabelComponentVue>
            <InputComponentVue
              id="serial"
              v-model="form.serialNumber"
              placeholder="Numero de serie"
            />
          </div>
        </div>
        <div class="flex gap-4">
          <div class="w-full">
            <LabelComponentVue for="fabricante">
              <template #name>
                <span>Fabricante</span>
              </template>
            </LabelComponentVue>
            <InputComponentVue
              v-model="form.manufacturer"
              placeholder="Fabricante"
            />
          </div>
          <div class="w-full">
            <LabelComponentVue for="modelo">
              <template #name>
                <span>Modelo</span>
              </template>
            </LabelComponentVue>
            <InputComponentVue v-model="form.model" placeholder="Modelo" />
          </div>
        </div>
        <div class="flex gap-4 items-center">
          <div class="w-full">
            <LabelComponentVue for="provider">
              <template #name>
                <span>Proveedor</span>
              </template>
            </LabelComponentVue>
            <InputComponentVue
              id="provider"
              v-model="form.provider"
              placeholder="Proveedor"
            />
          </div>
          <div class="flex gap-4 items-center">
            <div class="flex flex-col">
              <LabelComponentVue for="datePurchase">
                <template #name>
                  <span>Fecha de Compra</span>
                </template>
              </LabelComponentVue>
              <el-date-picker
                id="datePurchase"
                v-model="form.purchaseDate"
                type="date"
                placeholder="Fecha de compra"
                size="default"
              />
            </div>
            <div class="flex flex-col">
              <LabelComponentVue for="warranty">
                <template #name>
                  <span>Expiración de Garantía</span>
                </template>
              </LabelComponentVue>
              <el-date-picker
                id="warranty"
                v-model="form.warrantyExpiration"
                type="date"
                size="default"
                placeholder="Fecha de expiración"
              />
            </div>
          </div>
        </div>
        <div class="flex gap-4">
          <div class="w-full">
            <LabelComponentVue for="ubicacion">
              <template #name>
                <span>Año</span>
              </template>
            </LabelComponentVue>
            <InputComponentVue v-model="form.year" placeholder="Año" />
          </div>
          <div class="w-full">
            <LabelComponentVue for="horas">
              <template #name>
                <span>Horas de uso promedio diario</span>
              </template>
            </LabelComponentVue>
            <InputComponentVue
              v-model="form.hours"
              placeholder="Horas de uso promedio diario"
              type="number"
            />
          </div>
        </div>
        <div class="flex gap-4">
          <div class="w-full flex flex-col">
            <LabelComponentVue for="ubicacion">
              <template #name>
                <span>Ubicacion</span>
              </template>
            </LabelComponentVue>
            <el-select v-model="form.location" placeholder="Ubicacion">
              <el-option
                v-for="item in client?.plants"
                :key="item._id"
                :label="item.name"
                :value="item._id"
              />
            </el-select>
          </div>
          <div class="w-full flex flex-col">
            <LabelComponentVue for="estado">
              <template #name>
                <span>Estado</span>
              </template>
            </LabelComponentVue>
            <el-select v-model="form.status" placeholder="Estado">
              <el-option
                v-for="item in STATUS"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
        </div>
        <div v-if="form.category === 'component'" class="w-full flex flex-col">
          <LabelComponentVue for="asset">
            <template #name>
              <span>Activo</span>
            </template>
          </LabelComponentVue>
          <el-select id="asset" v-model="form.asset" placeholder="Activo">
            <el-option
              v-for="item in filteredAsset"
              :key="item._id"
              :label="item.name"
              :value="item._id"
            />
          </el-select>
        </div>
        <div class="flex gap-4">
          <div class="w-full flex flex-col">
            <LabelComponentVue for="description">
              <template #name>
                <span>Descripcion</span>
              </template>
            </LabelComponentVue>
            <textarea
              id="description"
              v-model="form.description"
              placeholder="Escriba una descripción del activo"
            ></textarea>
          </div>
          <div class="w-full flex flex-col">
            <LabelComponentVue for="observaciones">
              <template #name>
                <span>Observaciones</span>
              </template>
            </LabelComponentVue>
            <textarea
              id="observaciones"
              v-model="form.notes"
              placeholder="Escriba las observaciones"
            ></textarea>
          </div>
        </div>
      </div>
      <div v-if="form.category === 'plant'" class="p-4">
        <LabelComponentVue for="plant">
          <template #name>
            <span>Nombre de planta</span>
          </template>
        </LabelComponentVue>
        <InputComponentVue
          id="plant"
          v-model="form.plantName"
          placeholder="Nombre de planta"
        />
      </div>
      <div class="flex justify-end p-4 gap-2">
        <BaseButton
          v-if="!props.edit"
          color="blue"
          :disabled="!form.category ? true : false"
          @click="addAsset"
        >
          <template #name>
            <span>Guardar</span>
          </template>
        </BaseButton>
        <BaseButton
          v-if="props.edit"
          color="blue"
          :disabled="!form.category ? true : false"
          @click="updateAsset"
        >
          <template #name>
            <span>Actualizar</span>
          </template>
        </BaseButton>
        <BaseButton @click="$router.back()">
          <template #name>
            <span>Cancelar</span>
          </template>
        </BaseButton>
      </div>
    </section>
  </div>
</template>
