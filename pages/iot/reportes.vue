<script setup lang="ts">
import type { Screen, WidgetElement } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import { useData } from '@/composables/useData'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { TableComponent } from '@/components/shared'

definePageMeta({
  layout: 'iot',
  middleware: ['auth'],
})

const { deviceSelected } = useDevice();
const pending = ref(false);
const dateRangeReport = ref<{ start: Date, end: Date }>();
const variable = ref<string>();
const toast = useToast();
const date = ref(new Date());

const label = computed(() =>
  date.value.toLocaleDateString('es-CL', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }),
);
const cloneTemplateDevice = ref<WidgetElement[]>();

watch(
  () => deviceSelected.value?.template.screens,
  () => {
    const screens = deviceSelected.value?.template.screens.map((screen) => ({
      name: screen.name,
      type: screen.type,
      widgets: screen.widgets,
    }));

    // Filter widgets to remove indicators and output variables
    const filteredWidgets = screens?.flatMap((screen: Screen) =>
      screen.widgets.filter(
        (w: WidgetElement) =>
          w.widget !== 'indicator' && w.variableType !== 'output',
      )
    );

    // Use Map to remove duplicates efficiently
    const uniqueWidgets = new Map<string, WidgetElement>();
    filteredWidgets?.forEach((widget) => {
      if (widget.variable && !uniqueWidgets.has(widget.variable)) {
        uniqueWidgets.set(widget.variable, widget);
      }
    });
    cloneTemplateDevice.value = Array.from(uniqueWidgets.values());
  },
  { immediate: true },
);

const filteredVariables = computed(() => {
  if (!deviceSelected.value || !cloneTemplateDevice.value) {
    return [];
  }

  if (deviceSelected.value.dId === 'FRIGORIFICO_AQUACHILE_FREDDIE_TEST') {
    const excludedVariables = [
      '5mSgrdBU6RCZoL2Zh8gUUq--',
      'iNvahw5nrNHCkTVRhfedp6--',
      'r5CLmP4irWKLXr4KCzzDNQ--',
      'iNMZe55EKia8FUhRZeV--',
      'CPZYfRs3dUE69QhNEAj--'
    ];

    return cloneTemplateDevice.value.filter(widget => {
      return widget.variable && !excludedVariables.includes(widget.variable.trim());
    });
  }

  return cloneTemplateDevice.value;
});

const { fetchHistory, data, downloadFilePDF, downloadFileExcel } = useData()

// Logic to enable or disable the PDF download button
const canDownloadPDF = computed(() => {
  return deviceSelected.value?.dId === 'FRIGORIFICO_AQUACHILE';
})

async function fetchHistoryData() {
  try {
    if (
      !variable.value
      || !dateRangeReport.value?.start
      || !dateRangeReport.value.end
    )
      return
    pending.value = true
    await fetchHistory.mutateAsync({
      startTime: new Date(dateRangeReport.value.start),
      endTime: new Date(dateRangeReport.value.end),
      dId: deviceSelected.value!.dId,
      variable: variable.value,
    })
    await nextTick()
    pending.value = false
  }
  catch (error) {
    pending.value = false
    console.error(error)
  }
}

const configChart = ref<WidgetElement>()
watchEffect(() => {
  configChart.value = {
    unit: data.value?.tableData[0]?.unit ?? '',
    variableFullName: data.value?.tableData[0]?.variableFullName ?? '',
    variable: data.value?.tableData[0]?.variable ?? '',
    fontColor: '#f08a08',
    isInverted:
      !!data.value?.tableData[0].variableFullName?.includes('INMERSIÓN'),
  }
})

let COLUMNS: { key: string, label: string, sortable?: boolean }[]

watch(
  () => configChart.value,
  () => {
    if (
      configChart.value
      && configChart.value.variableFullName?.includes('CAUDAL')
    ) {
      COLUMNS = [
        {
          key: 'dId',
          label: 'ID',
        },
        {
          key: 'variableFullName',
          label: 'Nombre de variable',
        },
        {
          key: 'value',
          label: 'Valor',
        },
        {
          key: 'unit',
          label: 'Unidad',
        },
        {
          key: 'totalizator',
          label: 'Totalizador',
        },
        {
          key: 'createdAt',
          label: 'Fecha',
          sortable: true,
        },
      ]
    }
    else {
      COLUMNS = [
        {
          key: 'dId',
          label: 'ID',
        },
        {
          key: 'variableFullName',
          label: 'Nombre de variable',
        },
        {
          key: 'value',
          label: 'Valor',
        },
        {
          key: 'unit',
          label: 'Unidad',
        },
        {
          key: 'createdAt',
          label: 'Fecha',
          sortable: true,
        },
      ]
    }
  },
  { immediate: true },
)

// LOGIC TO DOWNLOAD PDF
async function handleDownloadPDF() {
  if (
    !variable.value ||
    !dateRangeReport.value?.start ||
    !dateRangeReport.value?.end
  ) {
    toast.add({
      title: 'Error',
      description: 'Debe seleccionar una variable y un rango de fechas',
      color: 'red',
      icon: 'i-heroicons-information-circle-20-solid',
    });
    return;
  }

  // Make sure downloadFile PDF returns a Bool or an ArrayBuffer
  const res = await downloadFilePDF(
    new Date(dateRangeReport.value?.start),
    new Date(dateRangeReport.value?.end),
    deviceSelected.value!.dId,
    variable.value,
  );

  // Make sure the type of beef is compatible
  const blob = new Blob([res as BlobPart], {
    type: 'application/pdf',
  });

  const link = document.createElement('a');
  const date = new Date();
  const formatDate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;

  const variableFullName: string = configChart.value?.variableFullName || "defaultValue";
  const cameraId = variableFullName.includes('C.1') ? '1' :
    variableFullName.includes('C.2') ? '2' :
      variableFullName === 'SENSOR AMBIENTE ENTRE ANDENES' ? '3' :
        'ERROR';


  link.href = window.URL.createObjectURL(blob);
  link.download = `Reporte Frigorífico_Cámara ${cameraId}_Fecha ${formatDate}.pdf`;
  link.click();
}

// LOGIC TO DOWNLOAD EXCEL
async function handleDownloadExcel() {
  if (
    !variable.value
    || !dateRangeReport.value?.start
    || !dateRangeReport.value.end
  ) {
    toast.add({
      title: 'Error',
      description: 'Debe seleccionar una variable y un rango de fechas',
      color: 'red',
      icon: 'i-heroicons-information-circle-20-solid',
    });
    return;
  }

  const res = await downloadFileExcel(
    new Date(dateRangeReport.value?.start),
    new Date(dateRangeReport.value?.end),
    deviceSelected.value!.dId,
    variable.value,
  );

  // Make sure network is an ArrayBuffer or similar
  const blob = new Blob([res as ArrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  const link = document.createElement('a');
  link.href = window.URL.createObjectURL(blob);
  link.download = `HISTORICO_${configChart.value?.variableFullName}.xlsx`;
  link.click();
}

watchEffect(async () => {
  if (
    variable.value
    && dateRangeReport.value?.start
    && dateRangeReport.value.end
  )
    await fetchHistoryData()
})

</script>

<template>
  <div>
    <div v-if="pending" class="w-full h-[80vh] flex justify-center items-center">
      <SharedLoaderComponent />
    </div>
    <div v-else>
      <div class="flex flex-wrap justify-between items-center gap-2">
        <USelect v-model="variable" :options="filteredVariables" value-attribute="variable"
          option-attribute="variableFullName" placeholder="Variable" class="w-full md:w-60" />
        <div class="flex flex-col w-full md:w-auto md:flex-row gap-2">
          <UPopover :popper="{ placement: 'bottom' }">
            <UButton icon="i-heroicons-calendar-days-20-solid" color="white" :label="label" />

            <template #panel>
              <VDatePicker v-model.range="dateRangeReport" trim-weeks :first-day-of-week="2" :range="true" />
            </template>
          </UPopover>
        </div>
        <div class="flex flex-col w-full md:w-auto md:flex-row gap-2">
          <UButton color="white" class="w-full justify-center sm:w-auto" :disabled="!canDownloadPDF"
            @click="handleDownloadPDF">
            Descargar PDF
          </UButton>
          <UButton color="white" class="w-full justify-center sm:w-auto" @click="handleDownloadExcel">
            Descargar Excel
          </UButton>
        </div>
      </div>
      <UCard class="mt-4 lg:max-w-full bg-white dark:bg-darkCard">
        <template #header>
          <h2 class="text-md font-bold text-left text-grayColor dark:text-whiteContent">
            VALORES HISTORICOS
          </h2>
        </template>
        <div class="min-w-[400px] min-h-[300px]">
          <LineChart :config="configChart!" :datas="data?.datas ?? []" class="h-[450px] w-full" />
        </div>
      </UCard>
      <UCard class="bg-white dark:bg-darkCard mt-2">
        <template #header>
          <h2 class="text-md font-bold text-left text-grayColor dark:text-whiteContent">
            VALORES PROMEDIOS
          </h2>
        </template>
        <TableComponent :rows="data ? data.tableAverage : []" class="mt-4" :columns="COLUMNS ?? []"
          :pagination="true" />
      </UCard>
    </div>
  </div>
</template>
