<script setup lang="ts">
import { computed, ref } from 'vue';
import type { WidgetElement, TableData, Gauge, Tunnel } from '@/interfaces/device';
import type { AverageTunnels, ProcessLogs, ProcessAverage } from '@/interfaces/process';
import { storeToRefs } from 'pinia';
import { useTurnsStore } from '@/stores/turns';

interface Props {
  config: WidgetElement[];
}
const props = defineProps<Props>();

const products = props.config.map((item) => item.product ?? "Error");
const weight = props.config.map((item) => item.weight ?? 0);
const carts = props.config.map((item) => item.carts ?? 0);

const { token } = useAuth()

// Obtener el estado reactivo del turno seleccionado
const turnsStore = useTurnsStore();
const { turns } = storeToRefs(turnsStore); // Esto hace que sea reactivo


const { data, execute } = useAsyncData<ProcessAverage[]>('averages', () =>
  $fetch(`${config.BASE_URL_API}/process-averages/filterByTurn`, {
    headers: {
      Authorization: token.value!,
    },
    query: {
      dId: props.config[0].selectedDevice?.dId,
      turn: turns.value, // Ahora utiliza el turno seleccionado en el navbar
      date: new Date().toISOString(), // Fecha actual
    },
  })
);

const { data: averageTunnels, execute: averageTunnelsExecute } = await useAsyncData<AverageTunnels>('averages-tunnels', () => $fetch(`${config.BASE_URL_API}/process-logs/average`, {
  headers: {
    Authorization: token.value!,
  },
  query: {
    dId: props.config[0].selectedDevice?.dId,
  }
}))

const { data: processLogs, execute: processLogsExecute } = useAsyncData<{ tunnel: string; logs: ProcessLogs[]; averageWeightFilete: number; averageWeightEntero: number; averageCartsFilete: number; averageCartsEntero: number; }[]>('process-logs', async () => {
  try {
    const response = await $fetch<{ tunnel: string; logs: ProcessLogs[]; averageWeightFilete: number; averageWeightEntero: number; averageCartsFilete: number; averageCartsEntero: number; }[]>(`${config.BASE_URL_API}/process-logs/filterByTurn`, {
      headers: {
        Authorization: token.value!,
      },
      query: {
        dId: props.config[0].selectedDevice?.dId,
        turn: turns.value,
        date: new Date().toISOString(),
      },
    });

    console.log("📥 Datos recibidos en processLogs:", response);

    return response ?? []; // Evita `null`, usa `[]` en vez de `[[]]`
  } catch (error) {
    console.error("❌ Error al obtener processLogs:", error);
    return []; // Evita `null`, usa `[]` en vez de `[[]]`
  }
});

const kilosFilete = ref<{ tunnel: string, kilos: number }[]>([
  { tunnel: 'TUNEL 1', kilos: 0 },
  { tunnel: 'TUNEL 2', kilos: 0 },
  { tunnel: 'TUNEL 3', kilos: 0 },
  { tunnel: 'TUNEL 4', kilos: 0 },
  { tunnel: 'TUNEL 5', kilos: 0 },
]);
const kilosEntero = ref<{ tunnel: string, kilos: number }[]>([
  { tunnel: 'TUNEL 1', kilos: 0 },
  { tunnel: 'TUNEL 2', kilos: 0 },
  { tunnel: 'TUNEL 3', kilos: 0 },
  { tunnel: 'TUNEL 4', kilos: 0 },
  { tunnel: 'TUNEL 5', kilos: 0 },
]);

const averageCartsFileteRef = ref(0);
const averageCartsEnteroRef = ref(0);

const tunnels = ref<Tunnel[][]>([
  [
    { type: products[0], start: 0, end: 0, kilos: weight[0], carros: carts[0] },
  ],
  [
    { type: products[0], start: 0, end: 0, kilos: weight[0], carros: carts[0] },
  ],
  [
    { type: products[0], start: 0, end: 0, kilos: weight[0], carros: carts[0] },
  ],
  [
    { type: products[0], start: 0, end: 0, kilos: weight[0], carros: carts[0] },
  ],
  [
    { type: products[0], start: 0, end: 0, kilos: weight[0], carros: carts[0] },
  ]
])

watch(averageTunnels as Ref<AverageTunnels>, (newData: AverageTunnels) => {
  const averageWeightFilete = newData.resultAverageWeight.filter(item => item.product === 'Filete')
  const averageWeightEntero = newData.resultAverageWeight.filter(item => item.product === 'Entero')

  const averageCartsFilete = newData.resultAverageCart.find(item => item.product === 'Filete')
  const averageCartsEntero = newData.resultAverageCart.find(item => item.product === 'Entero')

  averageWeightFilete.forEach(item => {
    if (item.tunnel === 'TUNEL 1') kilosFilete.value[0].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 2') kilosFilete.value[1].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 3') kilosFilete.value[2].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 4') kilosFilete.value[3].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 5') kilosFilete.value[4].kilos = item.average ?? 0
  })

  averageWeightEntero.forEach(item => {
    if (item.tunnel === 'TUNEL 1') kilosEntero.value[0].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 2') kilosEntero.value[1].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 3') kilosEntero.value[2].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 4') kilosEntero.value[3].kilos = item.average ?? 0
    else if (item.tunnel === 'TUNEL 5') kilosEntero.value[4].kilos = item.average ?? 0
  })

  averageCartsFileteRef.value = averageCartsFilete?.average ?? 0
  averageCartsEnteroRef.value = averageCartsEntero?.average ?? 0
}, { immediate: true })

watch(processLogs, (newData, oldData) => {
  if (!newData || !Array.isArray(newData) || newData.length === 0) {
    return;
  }

  // 🔄 Evita actualizar si los datos no cambiaron realmente
  if (JSON.stringify(newData) === JSON.stringify(oldData)) {
    return;
  }

  console.log("📥 Datos recibidos en processLogs:", newData);

  newData.forEach((tunnelData, index) => {
    kilosFilete.value[index].kilos = tunnelData.averageWeightFilete ?? 0;
    kilosEntero.value[index].kilos = tunnelData.averageWeightEntero ?? 0;

    tunnels.value[index] = tunnelData.logs.map((log: ProcessLogs) => {
      const startTime = new Date(log.startTime);
      const start = startTime.getHours() + startTime.getMinutes() / 60;
      const end = start + log.data.time / 60;

      return {
        type: log.state,
        start,
        end,
        kilos: log.data.weight,
        carros: log.data.cart,
      };
    });
  });

  // Cálculo de promedios de carros
  const validTunnelsFilete = newData.filter(tunnel => tunnel.averageCartsFilete > 0);
  const validTunnelsEntero = newData.filter(tunnel => tunnel.averageCartsEntero > 0);

  averageCartsFileteRef.value = validTunnelsFilete.reduce(
    (sum, tunnel) => sum + (tunnel.averageCartsFilete ?? 0),
    0
  ) / (validTunnelsFilete.length || 1);

  averageCartsEnteroRef.value = validTunnelsEntero.reduce(
    (sum, tunnel) => sum + (tunnel.averageCartsEntero ?? 0),
    0
  ) / (validTunnelsEntero.length || 1);
}, { immediate: true, deep: true }); // ✅ Evita parpadeo al inicializar


const tableData = computed(() => [
  {
    tipo: 'FILETE',
    kilos: kilosFilete.value.map(item => ({
      tunnel: item.tunnel,
      kilos: item.kilos, // Promedio de kilos para FILETE
    })),
    carros: averageCartsFileteRef.value, // Promedio de carros para FILETE
  },
  {
    tipo: 'ENTERO',
    kilos: kilosEntero.value.map(item => ({
      tunnel: item.tunnel,
      kilos: item.kilos, // Promedio de kilos para ENTERO
    })),
    carros: averageCartsEnteroRef.value, // Promedio de carros para ENTERO
  },
]);

const promedioCargaBetweenDeshielo = ref([])
const totalCargasDeshielo = ref(0)


const promedioCarga = ref<number>(0)
const promedioDescarga = ref<number>(0)
const promedioCongelado = ref<number>(0)
const promedioEnfriado = ref<number>(0)
const promedioDeshielo = ref<number>(0)

const gauges = ref<Gauge[]>([
  { title: 'Porcentaje de Eficiencia. \n%', value: 0, min: 0, max: 130, label: '', color: '#ffe000' },
  { title: 'Tasa de Congelación. \nReal vs Nominal', value: 0, min: 0, max: 1200, label: '', color: '#3498db' },
  { title: 'Promedio de horas. \nOperación Filete', value: 0, min: 0, max: 5, label: '', color: '#2ecc71' },
  { title: 'Promedio de horas. \nOperación Entero', value: 0, min: 0, max: 5, label: '', color: '#e74c3c' },
])

const topic = computed(() => `${props.config[0].selectedDevice?.plantId}/${props.config[0].selectedDevice?.dId}/process`)

watch(data, (newData) => {
  if (newData) {

    promedioCarga.value = newData.find(item => item.state === 'carga')?.averageTime ?? 0
    promedioDescarga.value = newData.find(item => item.state === 'descarga')?.averageTime ?? 0
    promedioCongelado.value = newData.find(item => item.state === 'operacion')?.averageTimeFreezed ?? 0
    promedioEnfriado.value = newData.find(item => item.state === 'operacion')?.averageTimeFresh ?? 0
    promedioDeshielo.value = newData.find(item => item.state === 'deshielo')?.averageTime ?? 0
    gauges.value[0].value = isNaN(newData[0]?.efficiency) ? +Number(0).toFixed(1) : +newData[0]?.efficiency.toFixed(1)
    gauges.value[1].value = isNaN(newData[0]?.freezedRate) ? +Number(0).toFixed(1) : +newData[0]?.freezedRate.toFixed(1)
    gauges.value[2].value = isNaN(Number(newData[0]?.operations.generalByProduct.find(item => item.product.toLowerCase() === 'filete')?.promedio)) ? Number(0) : Number(newData[0]?.operations.generalByProduct.find(item => item.product.toLowerCase() === 'filete')?.promedio)
    gauges.value[3].value = isNaN(Number(newData[0]?.operations.generalByProduct.find(item => item.product.toLowerCase() === 'entero')?.promedio)) ? Number(0) : Number(newData[0]?.operations.generalByProduct.find(item => item.product.toLowerCase() === 'entero')?.promedio)
    totalCargasDeshielo.value = newData.find((average) => average.state === 'operacion')?.operations.generalAllTunnelsTotals.promedio ?? 0
    newData.find((average) => average.state === 'operacion')?.operations.tunnels.forEach(tunnel => {
      if (tunnel.tunnel === 'TUNEL 1') {
        promedioCargaBetweenDeshielo.value[0] = {
          tunnel: tunnel.tunnel,
          kilos: tunnel.general.promedio,
        }
      }
      else if (tunnel.tunnel === 'TUNEL 2') {
        promedioCargaBetweenDeshielo.value[1] = {
          tunnel: tunnel.tunnel,
          kilos: tunnel.general.promedio,
        }
      }
      else if (tunnel.tunnel === 'TUNEL 3') {
        promedioCargaBetweenDeshielo.value[2] = {
          tunnel: tunnel.tunnel,
          kilos: tunnel.general.promedio,
        }
      }
      else if (tunnel.tunnel === 'TUNEL 4') {
        promedioCargaBetweenDeshielo.value[3] = {
          tunnel: tunnel.tunnel,
          kilos: tunnel.general.promedio,
        }
      }
      else if (tunnel.tunnel === 'TUNEL 5') {
        promedioCargaBetweenDeshielo.value[4] = {
          tunnel: tunnel.tunnel,
          kilos: tunnel.general.promedio,
        }
      }
    })

    if (!newData.find((average) => average.state === 'operacion')) {
      promedioCargaBetweenDeshielo.value[0] = {
        tunnel: 'TUNEL 1',
        kilos: 0,
      }
      promedioCargaBetweenDeshielo.value[1] = {
        tunnel: 'TUNEL 2',
        kilos: 0,
      }
      promedioCargaBetweenDeshielo.value[2] = {
        tunnel: 'TUNEL 3',
        kilos: 0,
      }
      promedioCargaBetweenDeshielo.value[3] = {
        tunnel: 'TUNEL 4',
        kilos: 0,
      }
      promedioCargaBetweenDeshielo.value[4] = {
        tunnel: 'TUNEL 5',
        kilos: 0,
      }
    }
  }
}, { immediate: true })

watch(turns, async () => {
  await execute(); // Ejecutar la consulta de nuevo con el nuevo turno
  await processLogsExecute(); // Recargar los logs con el nuevo turno
});

watch(tableData, (newData) => {
  console.log("📊 Tabla generada:", newData);
}, { immediate: true });

onMounted(async () => {

  await execute()
  await averageTunnelsExecute()
  await processLogsExecute()

  if (topic.value) {
    eventBus.on(topic.value, (data) => {
      console.log(data)
      const processAverageData = data as ProcessAverage;
      handleEvent(processAverageData);
    });
  } else {
    console.warn("Topic value is undefined.");
  }
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

function handleEvent(data: ProcessAverage) {
  gauges.value[0].value = data?.efficiency ?? 0
  if (data?.state === 'carga') {
    promedioCarga.value = data?.averageTime ?? 0
  }
  else if (data?.state === 'descarga') {
    promedioDescarga.value = data?.averageTime ?? 0
  }
  else if (data.state === 'deshielo') {
    promedioDeshielo.value = data?.averageTime ?? 0
  }
  else if (data?.state === 'operacion') {
    promedioCongelado.value = data?.averageTimeFreezed ?? 0
    promedioEnfriado.value = data?.averageTimeFresh ?? 0
    gauges.value[1].value = data?.freezedRate ?? 0
    gauges.value[2].value = Number(data?.operations.generalByProduct.find(item => item.product.toLowerCase() === 'filete')?.promedio) || 0
    gauges.value[3].value = Number(data?.operations.generalByProduct.find(item => item.product.toLowerCase() === 'entero')?.promedio) || 0
  }

}

const getOperationColor = (type: string): string => {
  switch (type) {
    case 'operacion': return '#3498db'
    case 'carga': return '#2ecc71'
    case 'descarga': return '#ffe000'
    case 'deshielo': return '#e74c3c'
    default: return '#3498db'
  }
}

const getSemiCircumference = (radius: number): number => {
  return Math.PI * radius;
};

const getStrokeDashoffset = (value: number, min: number, max: number, radius: number): number => {
  const clampedValue = Math.min(Math.max(value, min), max); // Limitar el valor entre min y max
  const range = max - min;
  const adjustedValue = clampedValue - min; // Usar el valor ajustado
  const percentage = 1 - (adjustedValue / range);
  const semiCircumference = getSemiCircumference(radius);
  return semiCircumference * percentage;
};

function generateHours(): string[] {
  const hours = [];
  for (let i = 0; i < 24; i++) {
    const formattedHour = `${i.toString().padStart(2, '0')}:00`; // Formato HH:00
    hours.push(formattedHour);
  }
  //hours.push('23:59');
  return hours;
}
</script>

<template>
  <div class="p-6 bg-gray-100 dark:bg-gray-800">
    <h1 class="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
      DASHBOARD CICLOS DE OPERACIÓN TÚNELES
    </h1>
    <!-- Gráficos semicirculares -->
    <div class="flex justify-between mb-8">
      <div v-for="(gauge, index) in gauges" :key="index" class="w-1/3 px-2">
        <h3 class="text-center mb-2 text-xl font-semibold text-gray-800 dark:text-white"
          v-html="gauge.title.replace(/\n/g, '<br>')"></h3>
        <div class="relative">
          <svg class="w-full" viewBox="0 0 100 60">

            <!-- Fondo del semicírculo -->
            <path d="M5 50 A45 45 0 0 1 95 50" fill="none" stroke="#e0e0e0" stroke-width="10" />

            <!-- Arco de progreso -->
            <path d="M5 50 A45 45 0 0 1 95 50" fill="none" :stroke="gauge.color" stroke-width="10"
              :stroke-dasharray="`${getSemiCircumference(45)} ${getSemiCircumference(45)}`"
              :stroke-dashoffset="getStrokeDashoffset(gauge.value, gauge.min, gauge.max, 45)" />

            <!-- Valor inicial -->
            <text x="5" y="58" text-anchor="start" class="text-[8px] fill-gray-800 dark:fill-white">0.0</text>

            <!-- Valor final -->
            <text x="95" y="58" text-anchor="end" class="text-[8px] fill-gray-800 dark:fill-white">
              {{ gauge.max.toFixed(1) }}
            </text>

            <!-- Línea intermedia -->
            <line :x1="50 - 45 * Math.cos(Math.PI * 0.75)" :y1="50 - 45 * Math.sin(Math.PI * 0.75)"
              :x2="50 - 35 * Math.cos(Math.PI * 0.75)" :y2="50 - 35 * Math.sin(Math.PI * 0.75)" stroke="black"
              stroke-width="2" />

            <!-- Valor intermedio -->
            <text :x="50 - 52 * Math.cos(Math.PI * 0.75)" :y="50 - 52 * Math.sin(Math.PI * 0.75)" text-anchor="middle"
              :font-size="gauge.title.includes('Tasa de Congelación') ? 8 : 10" class="fill-gray-800 dark:fill-white">
              {{
                gauge.title.includes('Porcentaje de Eficiencia')
                ? '100%'
                : gauge.title.includes('Tasa de Congelación')
                  ? '875kg/h.'
                  : ((gauge.max - gauge.min) * 0.75 + gauge.min).toFixed(1)
              }}
            </text>

            <!-- Texto central -->
            <text x="50" y="50" text-anchor="middle" class="text-2xl font-bold fill-gray-800 dark:fill-white" dy="-2">
              {{ gauge.value.toFixed(1) }}
            </text>

            <!-- Unidad -->
            <text x="50" y="50" text-anchor="middle" class="text-xs fill-gray-800 dark:fill-white" dy="12">
              {{ gauge.label }}

            </text>
          </svg>
        </div>
      </div>
    </div>
    <!-- Información adicional -->
    <div class="flex justify-between mb-8 text-gray-800 dark:text-white">
      <div class="text-center">
        <p class="text-lg font-semibold">Tiempo promedio de carga</p>
        <p class="text-3xl font-bold">{{ promedioCarga.toFixed(2) }}
          <text x="50" y="50" text-anchor="middle" class="text-lg fill-gray-800 dark:fill-white" dy="12">
            min
          </text>
        </p>
      </div>
      <div class="text-center">
        <p class="text-lg font-semibold">Tiempo promedio de descarga</p>
        <p class="text-3xl font-bold">{{ promedioDescarga.toFixed(2) }}
          <text x="50" y="50" text-anchor="middle" class="text-lg fill-gray-800 dark:fill-white" dy="12">
            min
          </text>
        </p>
      </div>
      <div class="text-center">
        <p class="text-lg font-semibold">Tiempo promedio de congelado</p>
        <p class="text-3xl font-bold">{{ promedioCongelado.toFixed(2) }}
          <text x="50" y="50" text-anchor="middle" class="text-lg fill-gray-800 dark:fill-white" dy="12">
            min
          </text>
        </p>
      </div>
      <div class="text-center">
        <p class="text-lg font-semibold">Tiempo promedio de enfriado</p>
        <p class="text-3xl font-bold">{{ promedioEnfriado.toFixed(2) }}
          <text x="50" y="50" text-anchor="middle" class="text-lg fill-gray-800 dark:fill-white" dy="12">
            min
          </text>
        </p>
      </div>
      <div class="text-center">
        <p class="text-lg font-semibold">Tiempo promedio de deshielo</p>
        <p class="text-3xl font-bold">{{ promedioDeshielo.toFixed(2) }}
          <text x="50" y="50" text-anchor="middle" class="text-lg fill-gray-800 dark:fill-white" dy="12">
            min
          </text>
        </p>
      </div>
    </div>
    <!-- Tabla de datos -->
    <div class="mb-8 overflow-x-auto">
      <table class="min-w-full bg-white dark:bg-gray-700 shadow-md rounded-lg overflow-hidden">
        <thead class="bg-gray-200 dark:bg-gray-600">
          <tr>
            <th class="py-2 px-4 text-left text-gray-700 dark:text-gray-300">Tipo</th>
            <th v-for="i in 5" :key="`th-t${i}`" class="py-2 px-4 text-right text-gray-700 dark:text-gray-300">
              Kilos Prom. T{{ i }}</th>
            <th class="py-2 px-4 text-right text-gray-700 dark:text-gray-300">N° Carros Promedio</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in tableData" :key="index">
            <td class="py-2 px-4 font-semibold text-gray-800 dark:text-gray-200">{{ row.tipo }}</td>
            <td v-for="(value, i) in row.kilos" :key="`td-${index}-${i}`"
              class="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
              {{ value.kilos?.toFixed(2) }}
            </td>
            <td class="py-2 px-4 text-right text-gray-800 dark:text-gray-200">{{ row.carros.toFixed(2) }}
            </td>
          </tr>
        </tbody>
      </table>
      <!-- Nota -->
      <span class="text-xs text-gray-500 font-extralight">
        *Los valores de la tabla muestran el promedio de productos para cada turno (día, tarde o noche). Si en
        un
        turno no existe ningún registro, se mostrará el valor 0 por defecto.
      </span>
    </div>
    <!-- Tabla de datos nro cargas-->
    <div class="mb-8 overflow-x-auto">
      <table class="min-w-full bg-white dark:bg-gray-700 shadow-md rounded-lg overflow-hidden">
        <thead class="bg-gray-200 dark:bg-gray-600">
          <tr>
            <th v-for="i in 5" :key="`th-t${i}`" class="py-2 px-4 text-right text-gray-700 dark:text-gray-300">
              Cargas prom. T{{ i }}</th>
            <th class="py-2 px-4 text-right text-gray-700 dark:text-gray-300">Promedio Total</th>
          </tr>
        </thead>
        <tbody>
          <!-- Solo mostrar las primeras 2 filas -->
          <!-- {{ promedioCargaBetweenDeshielo }} -->
          <tr v-for="(row, index) in [1]" :key="index">
            <td v-for="(value, i) in promedioCargaBetweenDeshielo" :key="`td-${index}-${i}`"
              class="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
              {{ value.kilos }}
            </td>
            <td class="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
              {{ totalCargasDeshielo }}
            </td>
          </tr>
        </tbody>
      </table>
      <!-- Nota -->
      <span class="text-xs text-gray-500 font-extralight">
        *Los valores de la tabla representan el número promedio de cargas entre deshielos para cada túnel.
        El "Promedio Total" muestra el promedio general de todos los túneles.
      </span>
    </div>
    <!-- Gráfico Gantt -->
    <div class="mb-8">
      <div class="flex flex-wrap justify-between items-center">
        <h3 class="text-lg font-semibold text-gray-800 dark:text-white">Programación de Túneles</h3>
        <div class="flex items-center gap-1">
          <UBadge :color="row.color" :label="row.type"
            v-for="(row, index) in [{ type: 'Operación', color: 'blue' }, { type: 'Carga', color: 'green' }, { type: 'Descarga', color: 'yellow' }, { type: 'Deshielo', color: 'red' }]"
            :key="index" />
        </div>
      </div>
      <div class="relative bg-white dark:bg-gray-700 shadow-md rounded-lg overflow-hidden">
        <div class="flex">
          <!-- Etiquetas de túneles -->
          <div class="w-24 flex-shrink-0">
            <div v-for="index in 5" :key="index"
              class="h-12 flex items-center justify-center bg-gray-200 dark:bg-gray-600 border-b border-gray-300 dark:border-gray-500 text-gray-800 dark:text-gray-200">
              Túnel {{ index }}
            </div>
          </div>
          <!-- Barras de operaciones -->
          <div class="flex-grow relative">
            <div v-for="(tunnel, index) in tunnels" :key="index" class="h-12 relative">
              <div v-for="(operation, opIndex) in tunnel" :key="`op-${index}-${opIndex}`" class="absolute h-full" :style="{
                left: `${operation.start * 100 / 24}%`,
                width: `${(operation.end - operation.start) * 100 / 24}%`,
                backgroundColor: getOperationColor(operation.type)
              }">
                <UTooltip class="w-full h-full cursor-pointer border-[0.5px] dark:border-gray-300 border-gray-700" :ui="{
                  base: 'h-min'
                }" :popper="{ arrow: true }">
                  <!-- Heredar el tamaño de la barra -->
                  <div class="">
                  </div>
                  <template #text>
                    <article class="flex flex-col items-center h-min">
                      <h4 class="text-xs text-gray-800 dark:text-white p-1 font-semibold">{{
                        operation.type.toLocaleUpperCase() }}</h4>
                      <span class="text-xs text-gray-800 dark:text-white p-1 font-semibold">
                        {{
                          operation.kilos }} Kilos
                        - {{ operation.carros }} Carros
                        <!-- <br>Inicio: {{ operation.start }}<br>
                        Fin: {{ operation.end }} -->
                      </span>
                    </article>

                  </template>
                </UTooltip>
              </div>
            </div>
            <!-- Escala de tiempo -->
            <div class="h-6 flex border-t border-gray-300 dark:border-gray-500">
              <div v-for="(hour, index) in generateHours()" :key="`hour-${index}`"
                class="flex-1 text-center text-xs border-l border-gray-300 dark:border-gray-500 text-gray-600 dark:text-gray-400">
                {{ hour }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
