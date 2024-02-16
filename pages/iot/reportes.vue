<script setup lang="ts">
import type { Screen, WidgetElement } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import { useData } from '@/composables/useData'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { downloadFile } from '@/utils/functions'
import { CardContainer, TableComponent } from '@/components/shared'

definePageMeta({
  layout: 'iot',
  middleware: ['authentication'],
})

const { deviceSelected } = useDevice()
const pending = ref(false)
const dateRangeReport = ref<{ start: Date, end: Date }>()
const variable = ref<string>()

const date = ref(new Date())

const label = computed(() => date.value.toLocaleDateString('es-CL', { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' }),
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
  },
  { immediate: true },
)

const { fetchHistory, data } = useData()
async function fetchHistoryData() {
  try {
    if (!variable.value || !dateRangeReport.value?.start || !dateRangeReport.value.end)
      return
    pending.value = true
    await fetchHistory.mutateAsync({
      startTime: new Date(dateRangeReport.value.start),
      endTime: new Date(dateRangeReport.value.end),
      dId: deviceSelected.value!.dId,
      variable: variable.value,
    })
    pending.value = false
  }
  catch (error) {
    pending.value = false
  }
}

const configChart = computed(() => {
  return {
    unit: data.value?.tableData[0]?.unit,
    variableFullName: data.value?.tableData[0]?.variableFullName,
    variable: data.value?.tableData[0]?.variable,
    fontColor: '#f08a08',
    inverse: !!data.value?.tableData[0].variableFullName?.includes('INMERSIÓN'),
  }
})

let COLUMNS: { key: string, label: string, sortable?: boolean }[]

watch(() => configChart.value, () => {
  if (configChart.value.variableFullName?.includes('CAUDAL')) {
    COLUMNS = [{
      key: 'dId',
      label: 'ID',
    }, {
      key: 'variableFullName',
      label: 'Nombre de variable',
    }, {
      key: 'value',
      label: 'Valor',
    }, {
      key: 'unit',
      label: 'Unidad',
    }, {
      key: 'totalizator',
      label: 'Totalizador',
    }, {
      key: 'time',
      label: 'Fecha',
      sortable: true,
    }]
  }
  else {
    COLUMNS = [{
      key: 'dId',
      label: 'ID',
    }, {
      key: 'variableFullName',
      label: 'Nombre de variable',
    }, {
      key: 'value',
      label: 'Valor',
    }, {
      key: 'unit',
      label: 'Unidad',
    }, {
      key: 'time',
      label: 'Fecha',
      sortable: true,
    }]
  }
}, { immediate: true })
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
          @update:model-value="fetchHistoryData()"
        />
        <div class="flex flex-col w-full md:w-auto md:flex-row gap-2">
          <UPopover :popper="{ placement: 'bottom' }">
            <UButton icon="i-heroicons-calendar-days-20-solid" color="white" :label="label" />

            <template #panel>
              <VDatePicker
                v-model.range="dateRangeReport"
                trim-weeks
                :first-day-of-week="2"

                :range="true"
                @update:model-value="fetchHistoryData()"
              />
            </template>
          </UPopover>
        </div>
        <UButton color="white" class="w-full justify-center sm:w-auto" @click="downloadFile(data ? data.tableData : [], data ? data.tableAverage : [])">
          Descargar Excel
        </UButton>
      </div>
      <UCard class="mt-4 lg:max-w-full bg-white dark:bg-darkCard">
        <template #header>
          <h2 class="text-md font-bold text-left text-grayColor dark:text-whiteContent">
            VALORES HISTORICOS
          </h2>
        </template>
        <LineChart :config="configChart" :datas=" data ? data.datas : []" class="h-[450px] w-full" />
      </UCard>
      <UCard class="bg-white dark:bg-darkCard mt-2">
        <template #header>
          <h2 class="text-md font-bold text-left text-grayColor dark:text-whiteContent">
            VALORES PROMEDIOS
          </h2>
        </template>
        <TableComponent
          :data="data ? data.tableAverage : []"
          class="mt-4"
          :columns="COLUMNS ?? []"
          :pagination="true"
        />
      </UCard>
    </div>
  </div>
</template>
