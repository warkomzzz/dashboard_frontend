<script lang="ts" setup>
import { IconArrowBack, IconPlus, IconMinus } from '@tabler/icons-vue';
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/vue';
import { useLocation } from '@/composables/useLocation';
import CardContainer from '@/components/shared/CardContainer.vue';
import BaseButton from '@/components/shared/BaseButton.vue';
definePageMeta({
  middleware: ['authentication'],
});

const { location, isLoading } = useLocation();

const clients = computed(() => location.value.filter((loc) => loc.type === 'client'));
const plants = computed(() => location.value.filter((loc) => loc.type === 'plant'));

</script>

<template>
  <div class="min-h-[calc(100vh-154px)] h-auto pb-4">
    <div class="flex gap-2">
      <BaseButton
        class="ml-4 my-4 py-1 px-3 flex items-center"
        color="blue"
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
          color="blue"
          @click="$router.push('/trazabilidad-y-gestion-activos/registrar')"
        >
          <template #name>
            <span>Agregar activo</span>
          </template>
        </BaseButton>
      </div>
    </div>
    <CardContainer class="py-3 px-4" title="Activos">
      <template #main>
        <div>
          <Disclosure
            v-for="client in clients"
            :key="client._id"
            v-slot="{ open }"
          >
            <div
              class="flex w-full border-b-[#9ca3af] border-b-[1px] px-4 py-5 text-left text-sm font-medium text-[#9ca3af] focus:outline-none focus-visible:ring focus-visible:ring-opacity-75"
            >
              <DisclosureButton class="mr-3">
                <IconPlus v-if="!open" :size="20" />
                <IconMinus v-else :size="20" />
              </DisclosureButton>
              <span>{{ client.name }}</span>
            </div>
            <DisclosurePanel class="dark:bg-darkContent bg-whiteContent">
              <Disclosure
                v-for="plant in plants"
                :key="plant._id"
                v-slot="{ open }"
              >
                <div
                  class="flex w-full border-b-[#9ca3af] border-b-[1px] px-4 py-5 text-left text-sm font-medium text-[#9ca3af] focus:outline-none focus-visible:ring focus-visible:ring-opacity-75"
                >
                  <DisclosureButton class="mr-3">
                    <IconPlus v-if="!open" :size="20" />
                    <IconMinus v-else :size="20" />
                  </DisclosureButton>
                  <span>{{ plant.name }}</span>
                </div>
              </Disclosure>
            </DisclosurePanel>
          </Disclosure>
        </div>
      </template>
    </CardContainer>
  </div>
</template>
