<script lang="ts" setup>
import { IconArrowBack, IconPlus, IconMinus, IconTrash } from '@tabler/icons-vue';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue';
import CardContainer from '@/components/shared/CardContainer.vue';
import BaseButton from '@/components/shared/BaseButton.vue';
import { useClient } from '@/composables/useClient';
import { useAssets } from '@/composables/useAssets';
definePageMeta({
  middleware: ['authentication', 'erp'],
});

const { client } = useClient();
const { assets, deleteAssetMutation } = useAssets();


const filterAssets = (id: string) => {
  return assets.value?.filter(
    (asset) => asset.location === id && asset.category === 'asset',
  );
};

const filterComponents = (plantId: string, id: string) => {
  return assets.value?.filter(
    (asset) =>
      asset.location === plantId &&
      asset.asset === id &&
      asset.category === 'component',
  );
};

const deleteAsset = (id: string) => {
  ElMessageBox.confirm('¿Está seguro de eliminar este activo?', 'Advertencia', {
    confirmButtonText: 'Eliminar',
    cancelButtonText: 'Cancelar',
    type: 'warning',
  })
    .then(() => {
      deleteAssetMutation(id)
        .then(() => {
          ElMessage.success('Activo eliminado correctamente');
        })
        .catch(() => {
          ElMessage.error('Error al eliminar el activo');
        });
    })
    .catch(() => {});
}
</script>

<template>
  <div class="min-h-[calc(100vh-140px)] h-auto pb-4">
    <div class="flex gap-2">
      <BaseButton
        class="ml-4 my-4 py-1 px-3 flex items-center"
        @click="$router.back()"
      >
        <template #name>
          <IconArrowBack class="w-6 h-6" />
          <span class="ml-2">Volver</span>
        </template>
      </BaseButton>

      <div class="flex items-center gap-2 ml-auto mr-4">
        <BaseButton
          class="py-1 px-3"
          @click="$router.push('/trazabilidad-y-gestion-activos/registrar')"
        >
          <template #name>
            <span>Agregar activo</span>
          </template>
        </BaseButton>
      </div>
    </div>
    <CardContainer class="py-3 px-4 m-4" title="Activos">
      <template #main>
        <div>
          <Disclosure
            v-for="plant in client?.plants"
            :key="plant._id"
            v-slot="{ open }"
          >
            <div
              class="flex w-full items-center border-b-[#9ca3af] border-b-[1px] px-4 py-5 text-left text-sm font-medium text-[#9ca3af] focus:outline-none focus-visible:ring focus-visible:ring-opacity-75"
            >
              <DisclosureButton class="mr-3 rounded-full border-none bg-blue-400 p-2">
                <IconPlus v-if="!open" :size="20" class="text-white" />
                <IconMinus v-else :size="20" class="text-white"/>
              </DisclosureButton>
              <span class="font-bold">{{ plant.name }}</span>
            </div>
            <DisclosurePanel
              v-if="filterAssets(plant._id)?.length > 0"
              class="px-4 pb-2 text-sm text-gray-500"
            >
              <Disclosure
                v-for="asset in filterAssets(plant._id)"
                :key="asset._id"
                v-slot="{ open }"
              >
                <div
                  class="flex w-full border-b-[#9ca3af] border-b-[1px] px-4 py-5 text-left text-sm font-medium text-[#9ca3af] focus:outline-none focus-visible:ring focus-visible:ring-opacity-75"
                >
                  <DisclosureButton class="mr-3 rounded-full border-none bg-blue-400 p-2">
                    <IconPlus v-if="!open" :size="20" class="text-white" />
                    <IconMinus v-else :size="20" class="text-white" />
                  </DisclosureButton>
                  <div class="w-full flex justify-between items-center">
                    <span class="font-bold">{{ asset.name }}</span>
                    <span>{{
                      asset.enabled ? 'Habilitado' : 'Desabilitado'
                    }}</span>
                    <span>{{
                      asset.status === 'maintenence'
                        ? 'En mantenimiento'
                        : asset.status === 'active'
                        ? 'Activo'
                        : 'Inactivo'
                    }}</span>
                    <div class="flex gap-2">
                        <BaseButton
                          class="py-1 px-3"
                          @click="deleteAsset(asset._id)"
                        >
                          <template #name>
                            <IconTrash class="w-4 h-4" />
                          </template>
                        </BaseButton>
                        <BaseButton
                          class="py-1 px-3"
                          @click="
                            $router.push(
                              `/trazabilidad-y-gestion-activos/${asset._id}`,
                            )
                          "
                        >
                          <template #name>
                            <span>Ver</span>
                          </template>
                        </BaseButton>
                      </div>
                  </div>
                </div>
                <DisclosurePanel
                  v-if="filterComponents(plant._id, asset._id)?.length > 0"
                  class="ml-4"
                >
                  <div
                    v-for="component in filterComponents(plant._id, asset._id)"
                    :key="component._id"
                  >
                    <div
                      class="flex justify-between items-center p-4 border-b-[1px]"
                    >
                      <span class="font-bold">{{ component.name }}</span>
                      <span>{{
                        asset.enabled ? 'Habilitado' : 'Desabilitado'
                      }}</span>
                      <span>{{
                        asset.status === 'maintenence'
                          ? 'En mantenimiento'
                          : asset.status === 'active'
                          ? 'Activo'
                          : 'Inactivo'
                      }}</span>
                      <div class="flex gap-2">
                        <BaseButton
                          class="py-1 px-3"
                          @click="deleteAsset(component._id)"
                        >
                          <template #name>
                            <IconTrash class="w-4 h-4" />
                          </template>
                        </BaseButton>
                        <BaseButton
                          class="py-1 px-3"
                          @click="
                            $router.push(
                              `/trazabilidad-y-gestion-activos/${component._id}`,
                            )
                          "
                        >
                          <template #name>
                            <span>Ver</span>
                          </template>
                        </BaseButton>
                      </div>
                    </div>
                  </div>
                </DisclosurePanel>
              </Disclosure>
            </DisclosurePanel>
          </Disclosure>
        </div>
      </template>
    </CardContainer>
  </div>
</template>
