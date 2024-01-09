<script setup lang="ts">
import flatPickr from 'vue-flatpickr-component'
import type { Screen, WidgetElement } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import { useData } from '@/composables/useData'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { downloadFile } from '@/utils/functions'
import { BaseButton, CardContainer, SelectComponent, TableComponent } from '@/components/shared'
import 'flatpickr/dist/flatpickr.css'
import 'flatpickr/dist/l10n/es.js'

definePageMeta({
  layout: 'iot',
  middleware: ['authentication'],
})

const { deviceSelected } = useDevice()
const pending = ref(false)
const dateRangeReport = ref<string[]>(['', ''])
const variable = ref<string>()

function disabledDate(time: Date) {
  return time.getTime() < new Date().getTime() - 3600 * 1000 * 24 * 31
}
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
    if (!variable.value || !dateRangeReport.value[0] || !dateRangeReport.value[1])
      return
    pending.value = true
    await fetchHistory.mutateAsync({
      startTime: new Date(dateRangeReport.value[0]),
      endTime: new Date(dateRangeReport.value[1]),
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
  }
})

const COLUMNS = ref<string[]>([])
const KEYS = ref<string[]>([])

watch(() => configChart.value, () => {
  if (configChart.value.variableFullName?.includes('CAUDAL')) {
    COLUMNS.value = ['ID', 'Nombre de variable', 'Valor', 'Unidad', 'Totalizador', 'Fecha']
    KEYS.value = ['dId', 'variableFullName', 'value', 'unit', 'totalizator', 'time']
  }
  else {
    COLUMNS.value = ['ID', 'Nombre de variable', 'Valor', 'Unidad', 'Fecha']
    KEYS.value = ['dId', 'variableFullName', 'value', 'unit', 'time']
  }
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
        <SelectComponent
          v-model="variable"
          :options="cloneTemplateDevice ?? []"
          prop="variable"
          name="variableFullName"
          placeholder="Variable"
          class="w-full md:w-60"
          size="sm"
          @update:model-value="fetchHistoryData()"
        />
        <div class="flex flex-col w-full md:w-auto md:flex-row gap-2">
          <flat-pickr
            v-model="dateRangeReport[0]"
            class="text-primary dark:text-white text-sm bg-white dark:bg-gray-700 shadow-md border-none rounded-md p-2 h-auto w-full md:w-[200px] text-center"
            :config="{
              disable: [disabledDate],
              locale: 'es',
              altInput: true,
              altFormat: 'F j, Y',
              dateFormat: 'Y/m/d',
              disableMobile: true,
            }"
            :disabled="pending"
            :placeholder="['Inicio']"
            @on-change="fetchHistoryData()"
          />
          <flat-pickr
            v-model="dateRangeReport[1]"
            class="text-primary dark:text-white text-sm bg-white dark:bg-gray-700 shadow-md border-none rounded-md p-2 h-auto w-full md:w-[200px] text-center"
            :config="{
              disable: [disabledDate],
              locale: 'es',
              altInput: true,
              altFormat: 'F j, Y',
              dateFormat: 'Y/m/d',
              disableMobile: true,
            }"

            :disabled="pending"
            :placeholder="['Termino']"
            @on-change="fetchHistoryData()"
          />
        </div>
        <BaseButton
          class="p-2 w-full md:w-auto"
          color="red"
          @click="downloadFile(data ? data.tableData : [], data ? data.tableAverage : [])"
        >
          <template #name>
            <span>Descargar Excel</span>
          </template>
        </BaseButton>
      </div>
      <CardContainer class="mt-4 h-[500px]" title="Datos historicos">
        <template #main>
          <LineChart :config="configChart" :datas=" data ? data.datas : []" class="h-[450px]" />
        </template>
      </CardContainer>
      <TableComponent
        :data="data ? data.tableAverage : []"
        :columns="COLUMNS"
        :keys="KEYS"
        :pagination="true"
      />
    </div>
  </div>
</template>
