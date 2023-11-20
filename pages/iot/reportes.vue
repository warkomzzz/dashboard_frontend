<script setup lang="ts">
import { Screen, WidgetElement } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import { useData } from '@/composables/useData'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { downloadFile } from '@/utils/functions'
import DataTable from '@/components/iot/DataTable.vue'
import CardContainer from '@/components/shared/CardContainer.vue'
import BaseButton from '@/components/shared/BaseButton.vue'
import DateRangePicker from 'flowbite-datepicker/DateRangePicker';
import SelectComponent from '~~/components/shared/SelectComponent.vue'

definePageMeta({
  layout: 'iot',
  middleware: ['authentication'],
})

useHead({
  title: 'IoT',
  meta: [
    {
      name: 'description',
      content:
        'En esta pagina podrá consultar los datos historicos de su servicio de telemetria',
    },
    {
      name: 'keywords',
      content: 'Telemetría, electrónica, IoT, datos, ingelsa chile',
    },
  ],
})

const { deviceSelected } = useDevice()
const pending = ref(false)
const date = ref<Date[]>([])
const variable = ref<string>()

const disabledDate = (time: any) => {
  return time.getTime() < new Date(new Date().getTime() - 3600 * 1000 * 24 * 31)
}
const array = ref<WidgetElement[]>()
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

    array.value = screens?.flatMap((screen: Screen) => {
      return screen.widgets.filter(
        (w: WidgetElement) =>
          w.widget !== 'indicator' && w.variableType !== 'output',
      )
    })
  },
  { immediate: true },
)

const { fetchHistory, data } = useData()
const fetchHistoryData = async () => {
  console.log(array.value)
  try {
    if (!variable.value || date.value.length === 0) return
    pending.value = true
    await fetchHistory.mutateAsync({
      startTime: date.value[0],
      endTime: date.value[1],
      dId: deviceSelected.value!.dId,
      variable: variable.value,
    })
    pending.value = false
  } catch (error) {
    pending.value = false
  }
}

const configs = computed(() => {
  return {
    unit: data.value.tableData?.[0]?.unit,
    variableFullName: data.value.tableData?.[0]?.variableFullName,
    variable: data.value.tableData?.[0]?.variable,
    fontColor: '#F56565',
  }
})

const COLUMNS = [
  {
    label: 'ID',
    prop: 'dId',
  },
  {
    label: 'Nombre',
    prop: 'variableFullName',
  },
  {
    label: 'Valor',
    prop: 'value',
  },
  {
    label: 'Unidad',
    prop: 'unit',
  },
  {
    label: 'Fecha',
    prop: 'time',
  },
]
</script>

<template>
  <div>
    <div
      v-if="pending"
      class="w-full h-[80vh] flex justify-center items-center"
    >
      <img
        class="motion-safe:animate-spin-slow"
        src="https://res.cloudinary.com/dwnzoup02/image/upload/v1683226647/assets_project/logo_ingelsa_Mesa_de_trabajo_1_copia_2_td7wui.png"
        width="100"
        height="100"
        alt="Ingelsa Logo"
      />
    </div>
    <div v-else>
      <div class="flex flex-wrap justify-between items-center gap-2">
        <SelectComponent
          v-model="variable"
          :options="array"
          prop="variable"
          name="variableFullName"
          placeholder="Variable"
          class="w-full sm:w-60"
          @update:model-value="fetchHistoryData()"
        />
        <!-- <el-select
          v-model="variable"
          placeholder="Variable"
          class="w-full sm:w-60"
          @change="fetchHistoryData()"
        >
          <el-option
            v-for="item in array"
            :key="item.variable"
            :label="item.variableFullName"
            :value="item.variable"
          >
          </el-option>
        </el-select> -->
        <div class="w-full md:w-1/3 sm:w-60">
          <el-date-picker
            v-model="date"
            type="datetimerange"
            range-separator="-"
            start-placeholder="Inicio"
            end-placeholder="Termino"
            style="width: 100%"
            :disabled-date="disabledDate"
            @change="fetchHistoryData()"
          >
          </el-date-picker>
        </div>
        <BaseButton
          class="p-2 w-full sm:w-auto"
          color="red"
          @click="downloadFile(data.tableData, data.tableAverage)"
        >
          <template #name>
            <span>Descargar Excel</span>
          </template>
        </BaseButton>
      </div>
      <CardContainer class="mt-4 h-[500px]" title="Datos historicos">
        <template #main>
          <LineChart :config="configs" :datas="data.datas" class="h-[450px]" />
        </template>
      </CardContainer>
      <DataTable :columns="COLUMNS" :table-average="data.tableAverage" />
    </div>
  </div>
</template>
