<script lang="ts" setup>
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/vue";
import { BaseButton, DialogComponent } from "@/components/shared/";
import { useClient } from "@/composables/useClient";
import { useAssets } from "@/composables/useAssets";

definePageMeta({
  layout: "layout-manage",
  middleware: ["auth", "erp"],
});

const { client } = useClient();
const { assets, deleteAssetMutation } = useAssets();
const toast = useToast();

function filterAssets(id: string) {
  return assets.value?.filter(
    (asset) => asset.location === id && asset.category === "asset"
  );
}

function filterComponents(plantId: string, id: string) {
  return assets.value?.filter(
    (asset) =>
      asset.location === plantId &&
      asset.asset === id &&
      asset.category === "component"
  );
}

async function deleteAsset(id: string) {
  toast.add({
    title: "Eliminando activo",
    description: "Eliminando activo, por favor espere",
    icon: "i-heroicons-trash-20-solid",
    color: "blue",
    actions: [
      {
        label: "Eliminar",
        click: async () => {
          try {
            await deleteAssetMutation(id);
            toast.add({
              title: "Activo eliminado",
              description: "El activo ha sido eliminado correctamente",
              icon: "i-heroicons-check-circle-20-solid",
              color: "green",
            });
          } catch (error) {
            toast.add({
              title: "Error",
              description: "Ha ocurrido un error al eliminar el activo",
              icon: "i-heroicons-x-circle-20-solid",
              color: "red",
            });
          }
        },
      },
      {
        label: "Cancelar",
        click: () => {
          toast.remove("delete");
        },
      },
    ],
  });
}
</script>

<template>
  <div class="min-h-[calc(100vh-140px)] h-auto pb-4">
    <div class="flex gap-2 justify-end mt-10">
      <UButton
        class="mr-4"
        color="white"
        @click="$router.push('/gestion-activos/registrar')"
      >
        Agregar activo
      </UButton>
    </div>
    <UCard
      class="py-3 px-4 m-4"
      :ui="{
        background: 'dark:bg-darkCard',
      }"
    >
      <template #header> Activos </template>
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
              class="mr-3 rounded-full border-none bg-blue-400 p-2 pb-1"
            >
              <UIcon
                :name="
                  open
                    ? 'i-heroicons-minus-small-20-solid'
                    : 'i-heroicons-plus-small-20-solid'
                "
                class="w-6 h-6 text-white"
              />
            </DisclosureButton>
            <span class="font-bold text-darkContent">{{ plant.name }}</span>
          </div>
          <DisclosurePanel v-if="filterAssets(plant.id)?.length > 0">
            <Disclosure
              v-for="(asset, idx) in filterAssets(plant.id)"
              :key="idx"
              v-slot="{ open }"
            >
              <div
                class="flex w-full dark:bg-darkContent/80 bg-whiteContent/80 justify-between rounded-lg mt-2 pr-4 pl-8 py-2 text-left text-sm font-medium text-[#9ca3af] dark:hover:bg-[#1f2937] hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-opacity-75 overflow-auto"
              >
                <DisclosureButton
                  class="mr-3 rounded-full border-none bg-blue-400 p-2 pb-0"
                >
                  <UIcon
                    :name="
                      open
                        ? 'i-heroicons-minus-small-20-solid'
                        : 'i-heroicons-plus-small-20-solid'
                    "
                    class="w-6 h-6 text-white"
                  />
                </DisclosureButton>
                <div class="w-full flex justify-between items-center">
                  <span class="font-bold">{{ asset.name }}</span>
                  <span>{{
                    asset.isActive ? "Habilitado" : "Desabilitado"
                  }}</span>
                  <span>{{
                    asset.status === "maintenence"
                      ? "En mantenimiento"
                      : asset.status === "active"
                      ? "Activo"
                      : "Inactivo"
                  }}</span>
                  <div class="flex gap-2">
                    <UButton
                      color="white"
                      leading-icon="i-heroicons-trash-20-solid"
                      @click="
                        deleteAsset(asset.id as string);
                      "
                    />
                    <UButton
                      color="white"
                      leading-icon="i-heroicons-eye-20-solid"
                      @click="$router.push(`/gestion-activos/${asset.id}`)"
                    />
                  </div>
                </div>
              </div>
              <DisclosurePanel
                v-if="filterComponents(plant.id, asset.id as string)?.length > 0"
              >
                <div
                  v-for="component in filterComponents(plant.id, asset.id as string)"
                  :key="component.id as string"
                >
                  <div
                    class="flex items-center w-full dark:bg-darkContent/80 bg-whiteContent/80 justify-between rounded-lg mt-2 pr-4 pl-20 py-2 text-left text-sm font-medium text-[#9ca3af] dark:hover:bg-[#1f2937] hover:bg-gray-200 focus:outline-none focus-visible:ring focus-visible:ring-opacity-75 overflow-auto"
                  >
                    <span class="font-bold">{{ component.name }}</span>
                    <span>{{
                      component.isActive ? "Habilitado" : "Desabilitado"
                    }}</span>
                    <span>{{
                      component.status === "maintenence"
                        ? "En mantenimiento"
                        : component.status === "active"
                        ? "Activo"
                        : "Inactivo"
                    }}</span>
                    <div class="flex gap-2">
                      <UButton
                        color="white"
                        leading-icon="i-heroicons-trash-20-solid"
                        @click="
                          deleteAsset(component.id as string);
                        "
                      />
                      <UButton
                        color="white"
                        leading-icon="i-heroicons-eye-20-solid"
                        @click="
                          $router.push(`/gestion-activos/${component.id}`)
                        "
                      />
                    </div>
                  </div>
                </div>
              </DisclosurePanel>
            </Disclosure>
          </DisclosurePanel>
        </Disclosure>
      </div>
    </UCard>
  </div>
</template>
