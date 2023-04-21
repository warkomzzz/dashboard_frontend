<template>
  <div>
    <div v-if="pending" class="w-full h-[80vh] flex justify-center items-center">
      <svg class="animate-spin-slow w-20 h-20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M17.6566 12H21M3 12H6.34315M12 6.34342L12 3M12 21L12 17.6569" stroke="#ff9b29" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> <path d="M16 8.00025L18.3642 5.63611M5.63629 18.364L8.00025 16M8.00022 8.00025L5.63608 5.63611M18.364 18.364L16 16" stroke="#0095FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
    </div>
    <div v-else>
      <div class="flex flex-wrap justify-between items-center gap-2">
        <el-select
          v-if="useAuthStore().user.userData.role === 'admin'"
          v-model="variable"
          placeholder="Variable"
          class="w-full sm:w-36"
        >
          <el-option
            v-for="item in useDevicesStore().getSelectedDevice.template.widgets"
            :key="item"
            :label="item.variableFullName"
            :value="item.variable"
          >
          </el-option>
        </el-select>
        <el-select
          v-if="useAuthStore().user.userData.role === 'user'"
          v-model="variable"
          placeholder="Variable"
        >
          <el-option
            v-for="item in useDevicesStore().getSelectedUserDevice.template
              .widgets"
            :key="item"
            :label="item.variableFullName"
            :value="item.variable"
          >
          </el-option>
        </el-select>
        <div v-if="useAuthStore().user.userData.role === 'admin'" class="w-full md:w-1/3 sm:w-60">
          <el-date-picker
            v-model="date"
            type="datetimerange"
            range-separator="-"
            start-placeholder="Inicio"
            end-placeholder="Termino"
            :disabled-date="disabledDate"
            style="width: 100%;"
            @change="getHistoryData()"
          >
          </el-date-picker>
        </div>
        <div v-if="useAuthStore().user.userData.role === 'user'">
          <el-date-picker
            v-model="date"
            type="datetimerange"
            range-separator="-"
            start-placeholder="Inicio"
            end-placeholder="Termino"
            @change="getUserHistoryData()"
          >
          </el-date-picker>
        </div>
        <BaseButton class="p-2 w-full sm:w-auto" @click="downloadFile()">
          <template #name>
            <span>Descargar Excel</span>
          </template>
        </BaseButton>
      </div>
      <Card class="mt-4 h-[500px]" title="Datos historicos">
        <template #main>
          <div class="flex justify-end">
            <BaseButton class="p-2" @click="resetFunction()">
              <template #name>
                <span>Resetear</span>
              </template>
            </BaseButton>
          </div>
          <LineChart :ncconfig="config" :datas="datas" class="max-h-[400px]" />
        </template>
      </Card>

      <Card class="mt-4" title="Caudal Promedio">
        <template #main>
          <label class="text-sm text-gray-500"> Datos por pagina </label>
          <el-select
            v-model="pagination.perPage"
            class="mb-3 w-20"
            size="small"
            placeholder="Per page"
          >
            <el-option
              v-for="item in pagination.perPageOptions"
              :key="item"
              :label="item"
              :value="item"
            >
            </el-option>
          </el-select>
          <el-table :data="queriedData">
            <el-table-column
              v-for="item in COLUMNS"
              :key="item"
              :prop="item.prop"
              :label="item.label"
            />
          </el-table>
          <div class="flex items-center justify-center">
            <el-pagination
              v-model:current-page="pagination.currentPage"
              :page-size="pagination.perPage"
              :pager-count="5"
              layout="prev, pager, next"
              :total="total"
            />
          </div>
        </template>
      </Card>

    </div>
  </div>
</template>

<script setup>
import { utils, write } from 'xlsx'
import { useDevicesStore } from '~~/store/devices'
import { useAuthStore } from '~~/store/auth'
import LineChart from '~~/components/Chart/LineChart.vue'
import { formatDate } from '~~/utils/functions'
import eventBus from '~~/utils/eventBus'

definePageMeta({
  title: 'Data',
  description: 'Data page',
  middleware: ['authentication']
})

const date = ref(null)
const disabledDate = (time) => {
  return time.getTime() < new Date(new Date().getTime() - 3600 * 1000 * 24 * 31)
}
const tableAverage = ref([])
const tableData = ref([])
const newTableData = ref([])
const newTableAverage = ref([])
const searchedData = ref([])
const datas = ref([])
const variable = ref(null)
const widget = ref(null)
const average = ref(0)
const config = computed(() => {
  return {
    yAxismin: widget.value ? widget.value.yAxismin : 0,
    yAxismax: widget.value ? widget.value.yAxismax : 1000,
    fontColor: '#F56565'
  }
})
const pagination = ref({
  perPage: 5,
  currentPage: 1,
  perPageOptions: [5, 10, 25, 50],
  total: 0
})
const queriedData = computed(() => {
  let result = tableAverage.value
  if (searchedData.length > 0) {
    result = searchedData
  }
  return result.slice(from.value, to.value)
})
const to = computed(() => {
  let highBound = from.value + pagination.value.perPage
  if (total.value < highBound) {
    highBound = total.value
  }
  return highBound
})
const from = computed(() => {
  return pagination.value.perPage * (pagination.value.currentPage - 1)
})
const total = computed(() => {
  return searchedData.value.length > 0
    ? searchedData.value.length
    : tableAverage.value.length
})
// Activar funcion en componente hijo line chart
const reset = ref(false)
const resetFunction = () => {
  reset.value = true
  eventBus.emit('reset', reset.value)
  setTimeout(() => {
    reset.value = false
    eventBus.emit('reset', reset.value)
  }, 100)
}
const COLUMNS = [
  {
    label: 'ID',
    prop: 'dId'
  },
  {
    label: 'Nombre',
    prop: 'variableFullName'
  },
  {
    label: 'Valor',
    prop: 'value'
  },
  {
    label: 'Unidad',
    prop: 'unit'
  },
  {
    label: 'Fecha',
    prop: 'time'
  }
]
const pending = ref(false)

const fetchData = async (endpoint, device) => {
  try {
    pending.value = true
    const { data, error } = await useFetch(endpoint, {
      headers: {
        token: useAuthStore().user.token
      },
      params: {
        startTime: date.value[0].getTime(),
        endTime: date.value[1].getTime(),
        dId: device.dId,
        variable: variable.value
      }
    })
    if (error.value || data === null) {
      throw new Error(error.value)
    }
    tableData.value = data.value?.data
    /* this.chartOptions.series[0].name =
          data.value?.data[0]?.variableFullName + ' ' + data.value?.data[0]?.unit */
    tableAverage.value = data.value?.average
    tableAverage.value.forEach((element, index) => {
      tableAverage.value[index].time = new Date(
        new Date(element.time).getTime() +
          new Date().getTimezoneOffset() * 60 * 1000 * 1
      ).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      })
      tableAverage.value[index].value = Number(element.value.toFixed(2))
      tableAverage.value[index]._id = index
    })
    addDatatoChart(data.value?.data)
    pending.value = false
  } catch (error) {
    console.log(error)
  }
}

const getHistoryData = async () => {
  widget.value = useDevicesStore().getSelectedDevice?.template.widgets.find(
    (v) => v.variable === variable.value
  )
  await fetchData(
    'http://localhost:3001/api/history-data',
    useDevicesStore().getSelectedDevice
  )
}
const getUserHistoryData = async () => {
  widget.value = useDevicesStore().getSelectedUserDevice?.template.widgets.find(
    (v) => v.variable === variable.value
  )

  await fetchData(
    'http://localhost:3001/api/user-history-data',
    useDevicesStore().getSelectedUserDevice
  )
}

const addDatatoChart = (data) => {
  datas.value = data.flatMap((element) => {
    return {
      y: Number(element?.value.toFixed(2)),
      x: formatDate(new Date(element.time).getTime())
    }
  })
  data.forEach((element, index) => {
    /* const aux = []
    aux.push({
      y: element?.value.toFixed(2),
      x: formatDate(new Date(element.time).getTime())
    })
    console.log(aux)
    datas.value.push(...aux) */
    tableData.value[index].time = new Date(
      new Date(element.time).getTime()
    ).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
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
      time: ''
    },
    {
      dId: '',
      variableFullName: 'Promedio',
      value: average.value.toFixed(2),
      time: ''
    }
  )
}
const downloadFile = () => {
  try {
    // Convertir datos a formato XLSX
    newTableData.value = tableData.value.map((obj) => {
      const { _id, dId, variableFullName, value, unit, time, ...rest } = obj
      return {
        Id: _id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Fecha: time,
        ...rest
      }
    })

    newTableAverage.value = tableAverage.value.map((obj) => {
      const { _id, dId, variableFullName, value, unit, time, ...rest } = obj
      return {
        Id: _id,
        Id_de_Dispositivo: dId,
        Variable: variableFullName,
        Valor: value,
        Unidad: unit,
        Fecha: time,
        ...rest
      }
    })

    // Convertir datos a XLSX
    const worksheet1 = utils.json_to_sheet(newTableData.value)
    const worksheet2 = utils.json_to_sheet(newTableAverage.value)
    const workbook = utils.book_new()
    utils.book_append_sheet(workbook, worksheet1, 'Caudal absoluto')
    utils.book_append_sheet(workbook, worksheet2, 'Promedio por dia')
    const xlsxData = write(workbook, {
      type: 'array',
      bookType: 'xlsx'
    })
    // Descargar archivo XLSX
    const blob = new Blob([xlsxData], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    })
    const link = document.createElement('a')
    link.href = window.URL.createObjectURL(blob)
    link.download = `Historico_${newTableData.value[0].Id_de_Dispositivo}_${newTableData.value[0].Variable}.xlsx`
    link.click()
  } catch (error) {
    console.error(error)
  }
}
</script>
