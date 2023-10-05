<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css';
import { IconSearch, IconDownload } from '@tabler/icons-vue';
import {
  TransitionRoot,
  Dialog,
  TransitionChild,
  DialogPanel,
} from '@headlessui/vue';
import { useCertification } from '../composables/useCertification';
import ManualIcon from '@/components/assets/icons/ManualIcon.vue';
import DocumentIcon from '@/components/assets/icons/DocumentIcon.vue';
import CardContainer from '@/components/shared/CardContainer.vue';
import PlansIcon from '@/components/assets/icons/PlansIcon.vue';
import RespaldoIcon from '@/components/assets/icons/RespaldoIcon.vue';
import IotIcon from '@/components/assets/icons/IotIcon.vue';
import CertificationIcon from '@/components/assets/icons/CertificationIcon.vue';
import ContactIcon from '@/components/assets/icons/ContactIcon.vue';
import MachineLearningIcon from '@/components/assets/icons/MachineLearning.vue';
definePageMeta({
  middleware: ['authentication'],
});

useHead({
  title: 'Plataforma Digital',
  meta: [
    {
      name: 'keywords',
      content:
        'control y automatización, IoT, electronica, digital, ingelsa chile',
    },
  ],
});

const cardData = [
  {
    title: 'Manuales',
    icon: ManualIcon,
    route: '/manuales',
  },
  {
    title: 'Documentos',
    icon: DocumentIcon,
    route: '/documentos',
  },
  {
    title: 'Planos',
    icon: PlansIcon,
    route: '/planos',
  },
  {
    title: 'Respaldo',
    icon: RespaldoIcon,
    route: '/respaldos',
  },
  {
    title: 'IoT',
    icon: IotIcon,
    route: '/iot',
  },
  {
    title: 'Certificaciones',
    icon: CertificationIcon,
    route: '/certificaciones',
  },
  {
    title: 'Contacto',
    icon: ContactIcon,
    route: '/contacto',
  },
  {
    title: 'Machine Learning',
    icon: MachineLearningIcon,
    route: '/machine-learning',
  },
];

const { manuals } = useManual();
const { certifications } = useCertification();
const { plans } = usePlan();
const { respaldos } = useRespaldo();
const { documents } = useDocument();
const { fileDownloadMutation } = useFile();
const search = ref('');
const loading = ref(false);

const data = computed(() => {
  return [
    ...manuals.value,
    ...certifications.value,
    ...plans.value,
    ...respaldos.value,
    ...documents.value,
  ];
});

const filteredData = computed(() => {
  if (search.value === '') {
    return [];
  }
  return data.value.filter((item) => {
    return item.filename.toLowerCase().includes(search.value.toLowerCase());
  });
});

const isOpen = ref(false);

function closeModal() {
  isOpen.value = false;
}
function openModal() {
  isOpen.value = true;
}

const donwloadFile = async (id: string, filename: string) => {
  try {
    loading.value = true;
    const res = await fileDownloadMutation.mutateAsync(id);
    const url = window.URL.createObjectURL(new Blob([res]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    loading.value = false;
  } catch (error) {
    loading.value = false;
    ElNotification({
      title: 'Error de Descarga',
      message: 'Hubo un error en la descarga, por favor intente mas tarde',
      type: 'error',
    });
  }
};
</script>

<template>
  <div>
    <main
      class="my-4 h-auto min-h-[calc(100vh-186px)] flex flex-col gap-10 justify-between items-center px-4"
    >
      <button
        class="flex items-center gap-2 border-2 rounded-full py-2 px-4 hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer self-start"
        @click="openModal"
      >
        <IconSearch :size="15" />
        <span>Buscar</span>
      </button>
      <TransitionRoot appear :show="isOpen" as="template">
        <Dialog as="div" class="relative z-9999" @close="closeModal">
          <TransitionChild
            as="template"
            enter="duration-300 ease-out"
            enter-from="opacity-0"
            enter-to="opacity-100"
            leave="duration-200 ease-in"
            leave-from="opacity-100"
            leave-to="opacity-0"
          >
            <div class="fixed inset-0 bg-black bg-opacity-25" />
          </TransitionChild>

          <div class="fixed inset-0 overflow-y-auto">
            <div
              class="flex min-h-full items-center justify-center p-4 text-center"
            >
              <TransitionChild
                as="template"
                enter="duration-300 ease-out"
                enter-from="opacity-0 scale-95"
                enter-to="opacity-100 scale-100"
                leave="duration-200 ease-in"
                leave-from="opacity-100 scale-100"
                leave-to="opacity-0 scale-95"
              >
                <DialogPanel
                  class="w-full max-w-2xl max-h-[60vh] overflow-scroll transform rounded-md text-left align-middle transition-all dark:bg-darkCard bg-whiteContent p-4"
                >
                  <el-input
                    v-model="search"
                    class="w-full"
                    placeholder="Escriba el nombre del archivo a buscar"
                    :prefix-icon="IconSearch"
                  />
                  <div class="mt-4">
                    <ul class="grid grid-cols-1 gap-4">
                      <li
                        v-for="item in filteredData"
                        :key="item._id"
                        class="col-span-1 flex shadow-sm rounded-md"
                      >
                        <div
                          class="flex-shrink-0 flex items-center justify-center w-16 bg-indigo-600 text-white text-sm font-medium rounded-l-md"
                        >
                          {{ item.filename.split('.')[1] }}
                        </div>
                        <div
                          class="flex-1 flex items-center justify-between border-t border-r border-b border-gray-200 bg-white rounded-r-md truncate"
                        >
                          <span
                            class="text-gray-900 font-medium px-4 py-2 text-sm truncate"
                          >
                            {{ item.filename }}
                          </span>
                          <div class="flex-shrink-0 pr-2">
                            <button
                              type="button"
                              class="w-8 h-8 inline-flex items-center justify-center text-gray-400 hover:text-gray-600"
                              :disabled="loading"
                              @click="donwloadFile(item._id, item.filename)"
                            >
                              <IconDownload :size="20" />
                            </button>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </DialogPanel>
              </TransitionChild>
            </div>
          </div>
        </Dialog>
      </TransitionRoot>
      <section class="flex flex-wrap justify-center items-center gap-4">
        <CardContainer
          v-for="item in cardData"
          :key="item.title"
          class="hover:bg-slate-200 dark:hover:bg-slate-500 cursor-pointer w-[328px] flex flex-col justify-center items-center"
          @click="$router.push(item.route)"
        >
          <template #main>
            <component :is="item.icon" class="w-20" />
            <h2 class="text-slate-600 dark:text-white font-extrabold">
              {{ item.title }}
            </h2>
          </template>
        </CardContainer>
      </section>
      <div></div>
    </main>
  </div>
</template>
