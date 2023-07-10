<script setup lang="ts">
import Swal from 'sweetalert2'
import { Widget } from '@/interfaces/device'
import { useDevice } from '@/composables/useDevice'
import { Average } from '@/interfaces/data'
import { useData } from '@/composables/useData'
import LineChart from '@/components/iot/Chart/LineChart.vue'
import { formatDate, downloadFile } from '@/utils/functions'
import eventBus from '@/utils/eventBus'
import DataTable from '@/components/iot/DataTable.vue'
import CardContainer from '@/components/shared/CardContainer.vue'
import BaseButton from '@/components/shared/BaseButton.vue'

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

interface Datas {
  x: string
  y: number
}

const { deviceSelected } = useDevice()
const pending = ref(false)

const date = ref<Date[]>([])
const disabledDate = (time: any) => {
  return time.getTime() < new Date(new Date().getTime() - 3600 * 1000 * 24 * 31)
}
const array = ref<Widget[]>()
watch(
  () => deviceSelected.value?.template.widgets,
  () => {
    array.value = deviceSelected.value?.template.widgets.filter((w) => !w.multi)
  },
  { immediate: true }
)

const { fetchHistory, tableData, tableAverage } = useData()
const fetchHistoryData = async () => {
  try {
    if (!variable.value || date.value.length === 0) return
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
      _id: '',
      dId: '',
      variableFullName: '',
      value: NaN,
      time: '',
      unit: '',
    },
    {
      _id: '',
      dId: '',
      variableFullName: 'Promedio',
      value: +average.value.toFixed(2),
      time: '',
      unit: '',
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
        <el-select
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
