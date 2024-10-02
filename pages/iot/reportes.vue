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

const { deviceSelected } = useDevice()
const pending = ref(false)
const dateRangeReport = ref<{ start: Date, end: Date }>()
const variable = ref<string>()
const toast = useToast()
const date = ref(new Date())

const label = computed(() =>
  date.value.toLocaleDateString('es-CL', {
    weekday: 'long',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }),
)
const cloneTemplateDevice = ref<WidgetElement[]>()

watch(
  () => deviceSelected.value,
  () => {
    const screens = deviceSelected.value?.template.screens.map((screen) => {
      return {
        name: screen.name,
        type: screen.type,
        widgets: screen.widgets,
      }
    })

    cloneTemplateDevice.value = screens?.flatMap((screen: Screen) => {
      return screen.widgets.filter(
        (w: WidgetElement) =>
          w.widget !== 'indicator' && w.variableType !== 'output',
      )
    })
    cloneTemplateDevice.value = Array.from(
      new Set(cloneTemplateDevice.value?.map(a => a.variable)),
    ).map((variable) => {
      return cloneTemplateDevice.value?.find(a => a.variable === variable)
    })
  },
  { immediate: true },
)

const { fetchHistory, data,downloadFilePDF, downloadFileExcel } = useData()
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

//LOGIC TO DOWNLOAD PDF
async function handleDownloadPDF() {
  if (
    !variable.value ||
    !dateRangeReport.value?.start ||
    !dateRangeReport.value.end
  ) {
    toast.add({
      title: 'Error',
      description: 'Debe seleccionar una variable y un rango de fechas',
      color: 'red',
      icon: 'i-heroicons-information-circle-20-solid',
    });
    return;
  }

  const res = await downloadFilePDF(
    new Date(dateRangeReport.value?.start),
    new Date(dateRangeReport.value?.end),
    deviceSelected.value!.dId,
    variable.value,
  );

  const blob = new Blob([res], {
    type: 'application/pdf',
  });

  const link = document.createElement('a');
  const date = new Date();
  const formatDate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;

  // With 'map' change name for sensor
  const sensorMap: { [key: string]: string } = {
    'ST-AM-F1-T1': 'Sensor Inicio C.1',
    'ST-AM-F1-T2': 'Sensor Centro C.1',
    'ST-AM-F1-T3': 'Sensor Término C.1',
    'ST-CA-F1-T1': 'Sensor Producto C.1',
    'ST-AM-F2-T1': 'Sensor Inicio C.2',
    'ST-AM-F2-T2': 'Sensor Centro C.2',
    'ST-AM-F2-T3': 'Sensor Término C.2',
    'ST-CA-F2-T1': 'Sensor Producto C.2'
  };

  // Get sensor name or default value
  let variableFullName: string = configChart.value?.variableFullName || "defaultValue";
  variableFullName = sensorMap[variableFullName] || variableFullName;

  // Assign and download the file
  link.href = window.URL.createObjectURL(blob);
  link.download = `Reporte Frigorífico_Cámara ${variableFullName}_Fecha ${formatDate}.pdf`;
  link.click();
}

//LOGIC TO DOWNLOAD EXCEL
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
    })
    return
  }
  const res = await downloadFileExcel(
    new Date(dateRangeReport.value?.start),
    new Date(dateRangeReport.value?.end),
    deviceSelected.value!.dId,
    variable.value,
  )
  const blob = new Blob([res], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
  const link = document.createElement('a');
  const date = new Date();
  const formatDate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;

  // With 'map' change name for sensor
  const sensorMap: { [key: string]: string } = {
    'ST-AM-F1-T1': 'Sensor Inicio C.1',
    'ST-AM-F1-T2': 'Sensor Centro C.1',
    'ST-AM-F1-T3': 'Sensor Término C.1',
    'ST-CA-F1-T1': 'Sensor Producto C.1',
    'ST-AM-F2-T1': 'Sensor Inicio C.2',
    'ST-AM-F2-T2': 'Sensor Centro C.2',
    'ST-AM-F2-T3': 'Sensor Término C.2',
    'ST-CA-F2-T1': 'Sensor Producto C.2'
  };

  // Get sensor name or default value
  let variableFullName: string = configChart.value?.variableFullName || "defaultValue";
  variableFullName = sensorMap[variableFullName] || variableFullName;

  // Assign and download the file
  link.href = window.URL.createObjectURL(blob);
  link.download = `Reporte Frigorífico_Cámara ${variableFullName}_Fecha ${formatDate}.xlsx`;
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
    <div
      v-if="pending"
      class="w-full h-[80vh] flex justify-center items-center"
    >
      <SharedLoaderComponent />
    </div>
    <div v-else>
      <div class="flex flex-wrap justify-between items-center gap-2">
        <USelect
          v-model="variable"
          :options="cloneTemplateDevice ?? []"
          value-attribute="variable"
          option-attribute="variableFullName"
          placeholder="Variable"
          class="w-full md:w-60"
        />
        <div class="flex flex-col w-full md:w-auto md:flex-row gap-2">
          <UPopover :popper="{ placement: 'bottom' }">
            <UButton
              icon="i-heroicons-calendar-days-20-solid"
              color="white"
              :label="label"
            />

            <template #panel>
              <VDatePicker
                v-model.range="dateRangeReport"
                trim-weeks
                :first-day-of-week="2"
                :range="true"
              />
            </template>
          </UPopover>
        </div>
      <div class="flex flex-col w-full md:w-auto md:flex-row gap-2">
        <UButton
          color="white"
          class="w-full justify-center sm:w-auto disabled"
          @click="handleDownloadPDF"
        >
          Descargar PDF
        </UButton>
        <UButton
          color="white"
          class="w-full justify-center sm:w-auto"
          @click="handleDownloadExcel"
        >
          Descargar Excel
        </UButton>
      </div>  
      </div>
      <UCard class="mt-4 lg:max-w-full bg-white dark:bg-darkCard">
        <template #header>
          <h2
            class="text-md font-bold text-left text-grayColor dark:text-whiteContent"
          >
            VALORES HISTORICOS
          </h2>
        </template>
        <div class="min-w-[400px] min-h-[300px]">
          <LineChart
            :config="configChart!"
            :datas="data?.datas ?? []"
            class="h-[450px] w-full"
          />
        </div>
      </UCard>
      <UCard class="bg-white dark:bg-darkCard mt-2">
        <template #header>
          <h2
            class="text-md font-bold text-left text-grayColor dark:text-whiteContent"
          >
            VALORES PROMEDIOS
          </h2>
        </template>
        <TableComponent
          :rows="data ? data.tableAverage : []"
          class="mt-4"
          :columns="COLUMNS ?? []"
          :pagination="true"
        />
      </UCard>
    </div>
  </div>
</template>
