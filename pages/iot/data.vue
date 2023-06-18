<template>
  <div>
    <div
      v-if="pending"
      class="w-full h-[80vh] flex justify-center items-center"
    >
      <svg
        class="animate-spin-slow w-20 h-20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g
          id="SVGRepo_tracerCarrier"
          stroke-linecap="round"
          stroke-linejoin="round"
        ></g>
        <g id="SVGRepo_iconCarrier">
          <path
            d="M17.6566 12H21M3 12H6.34315M12 6.34342L12 3M12 21L12 17.6569"
            stroke="#ff9b29"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
          <path
            d="M16 8.00025L18.3642 5.63611M5.63629 18.364L8.00025 16M8.00022 8.00025L5.63608 5.63611M18.364 18.364L16 16"
            stroke="#0095FF"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
          ></path>
        </g>
      </svg>
    </div>
    <div v-else>
      <div class="flex flex-wrap justify-between items-center gap-2">
        <el-select
          v-model="variable"
          placeholder="Variable"
          class="w-full sm:w-60"
        >
          <el-option
            v-for="item in deviceSelected?.template.widgets"
            :key="item.variable"
            :label="item.variableFullName"
            :value="item.variable"
          >
          </el-option>
        </el-select>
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
          @click="downloadFile(tableData, tableAverage)"
        >
          <template #name>
            <span>Descargar Excel</span>
          </template>
        </BaseButton>
      </div>
      <CardContainer class="mt-4 h-[500px]" title="Datos historicos">
        <template #main>
          <div class="flex justify-end">
            <BaseButton class="p-2" @click="resetFunction()">
              <template #name>
                <span>Resetear</span>
              </template>
            </BaseButton>
          </div>
          <LineChart :ncconfig="configs" :datas="datas" class="max-h-[400px]" />
        </template>
      </CardContainer>
      <DataTable :columns="COLUMNS" :table-average="tableAverage" />
    </div>
  </div>
</template>

<script setup lang="ts">
import Swal from 'sweetalert2'
import { useDevice } from '~/composables/useDevice'
import { Average } from '~/interfaces/data'
import { useData } from '~/composables/useData'
import LineChart from '~/components/iot/Chart/LineChart.vue'
import { formatDate, downloadFile } from '~/utils/functions'
import eventBus from '~/utils/eventBus'

definePageMeta({
  layout: 'iot',
  title: 'Data',
  description: 'Data page',
  middleware: ['authentication'],
})

interface Datas {
  x: string
  y: number
}

const { deviceSelected } = useDevice()
const pending = ref(false)

const date = ref<Date[]>([])
const disabledDate = (time) => {
  return time.getTime() < new Date(new Date().getTime() - 3600 * 1000 * 24 * 31)
}

const { fetchHistory, tableData, tableAverage } = useData()
const fetchHistoryData = async () => {
  try {
    if (!variable.value || !date.value) return
    pending.value = true
    const data = await fetchHistory(
      '/user-history-data',
      deviceSelected.value!,
      date.value[0],
      date.value[1],
      variable.value
    )
    addDatatoChart(data.data)
    pending.value = false
  } catch (error) {
    pending.value = false
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Algo salio mal!',
    })

  }
}

const datas = ref<Datas[]>([])
const variable = ref<string>()
const widget = computed(() => {
  return deviceSelected.value?.template.widgets.find((element) => {
    return element.variable === variable.value
  })
})
const average = ref(0)
const configs = computed(() => {
  return {
    yAxismin: widget.value ? widget.value.yAxismin : 0,
    yAxismax: widget.value ? widget.value.yAxismax : 1000,
    unit: widget.value ? widget.value.unit : '',
    variable: widget.value ? widget.value.variable : '',
    fontColor: '#F56565',
  }
})
// Activar funcion en componente hijo line chart
const reset = ref(false)
const resetFunction = () => {
  reset.value = true
  eventBus.emit(`reset/${widget.value?.variable}`, reset.value)
  setTimeout(() => {
    reset.value = false
    eventBus.emit(`reset/${widget.value?.variable}`, reset.value)
  }, 100)
}

const addDatatoChart = (data: Average[]) => {
  datas.value = data.flatMap((element) => {
    return {
      y: Number(element?.value.toFixed(2)),
      x: formatDate(new Date(element.time).getTime()),
    }
  })
  data.forEach((element, index) => {
    tableData.value[index].time = new Date(
      new Date(element.time).getTime()
    ).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
    tableData.value[index].value = Number(element.value.toFixed(2))
    tableData.value[index]._id = index
  })
  average.value =
    tableData.value.reduce((acummulator, object) => {
      return acummulator + object.value
    }, 0) / tableData.value.length
  // Convertir datos a formato XLSX
  tableData.value.push(
    {
      dId: '',
      variableFullName: '',
      value: '',
      time: '',
    },
    {
      dId: '',
      variableFullName: 'Promedio',
      value: average.value.toFixed(2),
      time: '',
    }
  )
}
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
