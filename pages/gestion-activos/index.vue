<script lang="ts" setup>
import {
  IconArrowBack,
  IconMinus,
  IconPlus,
  IconTrash,
} from '@tabler/icons-vue'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue'
import {
  BaseButton,
  CardContainer,
  DialogComponent,
} from '@/components/shared/'
import { useClient } from '@/composables/useClient'
import { useAssets } from '@/composables/useAssets'

definePageMeta({
  middleware: ['authentication', 'erp'],
})

const { client } = useClient()
const { assets, deleteAssetMutation } = useAssets()

const { $toast } = useNuxtApp()
function filterAssets(id: string) {
  return assets.value?.filter(
    asset => asset.location === id && asset.category === 'asset',
  )
}

function filterComponents(plantId: string, id: string) {
  return assets.value?.filter(
    asset =>
      asset.location === plantId
      && asset.asset === id
      && asset.category === 'component',
  )
}

const isOpen = ref<boolean>(false)
const assetId = ref<string>()

function deleteAsset() {
  deleteAssetMutation(assetId.value!)
    .then(() => {
      $toast({
        text: 'Activo eliminado exitosamente',
        duration: 3000,
        gravity: 'top',
        position: 'right',
        style: {
          background: 'linear-gradient(to right, #00b09b, #96c93d)',
        },
        stopOnFocus: true,
      })
    })
    .catch(() => {
      $toast({
        text: 'Error al eliminar el activo',
        duration: 3000,
        gravity: 'top',
        position: 'right',
        style: {
          background: 'linear-gradient(to right, #ff5f6d, #ffc371',
        },
        stopOnFocus: true,
      })
    })
}
</script>

<template>
  <div class="min-h-[calc(100vh-140px)] h-auto pb-4">
    <DialogComponent
      title="Advertencia"
      message="¿Está seguro de eliminar este activo?"
      :is-open="isOpen"
      @update:is-open="isOpen = false"
    >
      <template #button>
        <BaseButton color="blue" @click="deleteAsset()">
          <template #name>
            Eliminar activo
          </template>
        </BaseButton>
        <BaseButton class="text-primary" @click="isOpen = false">
          <template #name>
            Cancelar
          </template>
        </BaseButton>
      </template>
    </DialogComponent>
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
        <div class="flex flex-col">
          <Disclosure
            v-for="plant in client?.plants"
            :key="plant.id"
            v-slot="{ open }"
            as="div"
            class="mb-2"
          >
            <div
              class="flex w-full items-center rounded-lg bg-whiteContent dark:bg-darkContent px-4 py-2 text-left text-sm font-medium text-primary dark:text-whiteContent hover:bg-whiteContent/70 focus:outline-none focus-visible:ring focus-visible:ring-purple-500/75"
            >
              <DisclosureButton
                class="mr-3 rounded-full border-none bg-blue-400 p-2"
              >
                <IconPlus v-if="!open" :size="20" class="text-white" />
                <IconMinus v-else :size="20" class="text-white" />
              </DisclosureButton>
              <span class="font-bold">{{ plant.name }}</span>
            </div>
            <DisclosurePanel v-if="filterAssets(plant.id)?.length > 0">
              <Disclosure
                v-for="asset in filterAssets(plant.id)"
                :key="asset._id"
                v-slot="{ open }"
              >
                <div
                  class="flex w-full dark:bg-darkContent/80 bg-whiteContent/80 justify-between rounded-lg mt-2 pr-4 pl-8 py-2 text-left text-sm font-medium text-[#9ca3af] dark:hover:bg-[#1f2937] hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-opacity-75 overflow-auto"
                >
                  <DisclosureButton
                    class="mr-3 rounded-full border-none bg-blue-400 p-2"
                  >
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
                        @click="
                          isOpen = true;
                          assetId = asset._id
                        "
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
                  v-if="filterComponents(plant.id, asset._id)?.length > 0"
                >
                  <div
                    v-for="component in filterComponents(plant.id, asset._id)"
                    :key="component._id"
                  >
                    <div
                      class="flex items-center w-full dark:bg-darkContent/80 bg-whiteContent/80 justify-between rounded-lg mt-2 pr-4 pl-20 py-2 text-left text-sm font-medium text-[#9ca3af] dark:hover:bg-[#1f2937] hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-opacity-75 overflow-auto"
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
                          @click="
                            isOpen = true;
                            assetId = component._id
                          "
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
