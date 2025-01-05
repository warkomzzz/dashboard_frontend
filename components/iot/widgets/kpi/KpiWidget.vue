<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue';
import type { Screen, WidgetElement, TableData, Gauge, Tunnel } from '@/interfaces/device';
import { useData } from '@/composables/useData'
import { useDevice } from '@/composables/useDevice'

// Main types and references
interface Props {
    config: WidgetElement[];
}
const props = defineProps<Props>();

const products = props.config.map((item) => item.product ?? "Error");
const weight = props.config.map((item) => item.weight ?? 0);
const carts = props.config.map((item) => item.carts ?? 0);

function formatDate(date: Date): string {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
}

const currentTime = () => formatDate(new Date());

const stateHistory = new Map<
    string,
    {
        isFreezed: boolean;
        isWarmed: boolean;
        isLoadingTunnel: boolean;
        isUnloadingTunnel: boolean;
        assignedTime: string | null;
    }
>();

const filterResults = props.config.reduce(
    (acc, item) => {
        if (item.tag?.includes("ST-AM")) {
            const itemKey = item.variable;

            // Si no existe un registro para este itemKey, inicializamos sus valores
            if (!stateHistory.has(itemKey)) {
                stateHistory.set(itemKey, {
                    isFreezed: false,
                    isWarmed: false,
                    isLoadingTunnel: false,
                    isUnloadingTunnel: false,
                    assignedTime: null,
                });
            }

            const currentState = stateHistory.get(itemKey)!;

            // Comprobar si hubo algún cambio en los valores relevantes
            const hasChanged =
                item.isFreezed !== currentState.isFreezed ||
                item.isWarmed !== currentState.isWarmed ||
                item.isLoadingTunnel !== currentState.isLoadingTunnel ||
                item.isUnloadingTunnel !== currentState.isUnloadingTunnel;

            // Actualizar estados y tiempos solo si hubo cambios
            if (hasChanged) {
                currentState.isFreezed = item.isFreezed ?? false;
                currentState.isWarmed = item.isWarmed ?? false;
                currentState.isLoadingTunnel = item.isLoadingTunnel ?? false;
                currentState.isUnloadingTunnel = item.isUnloadingTunnel ?? false;
                currentState.assignedTime = currentTime();
            }

            // Agregar al resultado filtrado con tiempos asignados
            acc.push({
                ...item,
                isFreezedAssignedTime: currentState.isFreezed ? currentState.assignedTime : null,
                isWarmedAssignedTime: currentState.isWarmed ? currentState.assignedTime : null,
                isLoadingTunnelAssignedTime: currentState.isLoadingTunnel ? currentState.assignedTime : null,
                isUnloadingTunnelAssignedTime: currentState.isUnloadingTunnel ? currentState.assignedTime : null,
            });
        }
        return acc;
    },
    [] as any[]
);

console.log("RESULTS WITH ASSIGNED TIMES", filterResults);
const { token } = useAuth()
const { data, execute } = useAsyncData('averages', () => $fetch(`${config.BASE_URL_API}/process-averages`, {
  headers: {
    Authorization: token.value!,
  },
  query: {
    dId: 'FRIGORIFICO_AQUACHILE_FREDDIE_TEST',
  }
}), {
})

const averageCartsFilete = ref(0);
const averageCartsEntero = ref(0);

const kilosFilete = ref<number[]>([]);
const kilosEntero = ref<number[]>([]);

// Función para calcular el promedio de carros
function calculateAverageCarts(productFilter: string): number {
    const filteredItems = props.config.filter(
        item =>
            (item.product === productFilter || item.product === "Filete y Entero") &&
            item.tag?.includes("ST-AM")
    );
    if (filteredItems.length === 0) return 0;

    const totalCarts = filteredItems
        .map(item => item.carts ?? 0)
        .reduce((sum, carts) => sum + carts, 0);

    return totalCarts / filteredItems.length;
}

// Función para calcular la lista de kilos
function calculateWeightList(productFilter: string): number[] {
    const filteredItems = props.config.filter(
        item => item.tag?.includes("ST-AM")
    );

    const weightList = filteredItems.map(item =>
        (item.product === productFilter || item.product === "Filete y Entero")
            ? (item.weight ?? 0)
            : 0
    );
    return Array.from({ length: 5 }, (_, i) => weightList[i] ?? 0);
}

// Ahora usamos los valores computados en tableData
const tableData = computed<TableData[]>(() => [
    {
        tipo: 'FILETE',
        kilos: kilosFilete.value,
        carros: averageCartsFilete.value,
    },
    {
        tipo: 'ENTERO',
        kilos: kilosEntero.value,
        carros: averageCartsEntero.value
    },
]);

const promedioCarga = ref<number>(0.00)
const promedioDescarga = ref<number>(0.00)
const promedioCongelado = ref<number>(0.00)
const promedioEnfriado = ref<number>(0.00)

const gauges = ref<Gauge[]>([
    { title: 'Porcentaje de Eficiencia. %', value: 0.00, min: 0, max: 950, label: '', color: '#3498db' },
    { title: 'Promedio horas de Operación. Filete', value: 0.00, min: 0, max: 5, label: '', color: '#2ecc71' },
    { title: 'Promedio horas de Operación. Entero', value: 0.00, min: 0, max: 5, label: '', color: '#e74c3c' }
])

const topic = computed(() => `${props.config[0].selectedDevice?.plantId}/${props.config[0].selectedDevice?.dId}/process`)


watch(data, (newData) => {
  promedioCarga.value = newData.find(item => item.state === 'cargando')?.averageTime ?? 0
  promedioDescarga.value = newData.find(item => item.state === 'descargando')?.averageTime ?? 0
  promedioCongelado.value = newData.find(item => item.state === 'congelando')?.averageTime ?? 0
  promedioEnfriado.value = newData.find(item => item.state === 'descongelando')?.averageTime ?? 0
  gauges.value[0].value = +newData[0].efficiency ?? 0
  gauges.value[1].value = +newData[0].operations.find(item => item.product === 'FILETE')?.average ?? 0
  gauges.value[2].value = +newData[0].operations.find(item => item.product === 'ENTERO')?.average ?? 0
})

onMounted(async() => {
  await execute()

  eventBus.on(topic.value, handleEvent)
})

onUnmounted(() => {
  eventBus.off(topic.value)
})

function handleEvent(data: any) {
  gauges.value[0].value = data?.efficiency ?? 0
  if (data?.state === 'cargando') {
    promedioCarga.value = data?.averageTime ?? 0
  }
  else if (data?.state === 'descargando') {
    promedioDescarga.value = data?.averageTime ?? 0
  }
  else if (data?.state === 'congelando') {
    promedioCongelado.value = data?.averageTime ?? 0
  }
  else if (data?.state === 'descongelando') {
    promedioEnfriado.value = data?.averageTime ?? 0
    gauges.value[1].value = +data?.operations.find(item => item.product === 'FILETE')?.average ?? 0
    gauges.value[2].value = +data?.operations.find(item => item.product === 'ENTERO')?.average ?? 0
  }

}



const startDate = ref<Date>(new Date())
const start = startDate.value.getHours() + startDate.value.getMinutes() / 60
const tunnels = ref<Tunnel[][]>([
    [
        { type: products[2], start: start, end: 3.5, kilos: weight[2], carros: carts[2] },
    ],
    [
        { type: products[5], start: start, end: 3.5, kilos: weight[5], carros: carts[5] },
    ],
    [
        { type: products[8], start: start, end: 3.5, kilos: weight[8], carros: carts[8] },
    ],
    [
        { type: products[11], start: start, end: 3.5, kilos: weight[11], carros: carts[11] },
    ],
    [
        { type: products[14], start: start, end: 3.5, kilos: weight[14], carros: carts[14] },
    ]
])

const getOperationColor = (type: string): string => {
    switch (type) {
        case 'Filete': return '#3498db'
        case 'Entero': return '#2ecc71'
        case 'Deshielo': return '#e74c3c'
        default: return '#95a5a6'
    }
}

const getSemiCircumference = (radius: number): number => {
    return Math.PI * radius
}

const getStrokeDashoffset = (value: number, min: number, max: number, radius: number): number => {
    const range = max - min
    const adjustedValue = value - min
    const percentage = 1 - (adjustedValue / range)
    const semiCircumference = getSemiCircumference(radius)
    return semiCircumference * percentage
}

function generateHours(): string[] {
    const hours = [];
    for (let i = 0; i < 24; i++) {
        const formattedHour = `${i.toString().padStart(2, '0')}:00`; // Formato HH:00
        hours.push(formattedHour);
    }
    hours.push('23:59');
    return hours;
}

// Usamos watchEffect para recalcular cada vez que props.config cambie
watchEffect(() => {
    averageCartsFilete.value = calculateAverageCarts("Filete");
    averageCartsEntero.value = calculateAverageCarts("Entero");

    // Actualizamos las listas de kilos para cada tipo
    kilosFilete.value = calculateWeightList("Filete");
    kilosEntero.value = calculateWeightList("Entero");
});
</script>

<template>
    <div class="p-6 bg-gray-100 dark:bg-gray-800">
        <h1 class="text-2xl font-bold mb-6 text-center text-gray-800 dark:text-white">
            DASHBOARD CICLOS DE OPERACIÓN TÚNELES
        </h1>
        <!-- Gráficos semicirculares -->
        <div class="flex justify-between mb-8">
            <div v-for="(gauge, index) in gauges" :key="index" class="w-1/3 px-2">
                <h3 class="text-center mb-2 text-sm font-semibold text-gray-800 dark:text-white">{{ gauge.title }}</h3>
                <div class="relative">
                    <svg class="w-full" viewBox="0 0 100 60">
                        <!-- Fondo del semicírculo -->
                        <path d="M5 50 A45 45 0 0 1 95 50" fill="none" stroke="#e0e0e0" stroke-width="10" />
                        <!-- Arco de progreso -->
                        <path d="M5 50 A45 45 0 0 1 95 50" fill="none" :stroke="gauge.color" stroke-width="10"
                            :stroke-dasharray="`${getSemiCircumference(45)} ${getSemiCircumference(45)}`"
                            :stroke-dashoffset="getStrokeDashoffset(gauge.value, gauge.min, gauge.max, 45)" />
                        <!-- Valor inicial -->
                        <text x="5" y="58" text-anchor="start"
                            class="text-[8px] fill-gray-800 dark:fill-white">0,00</text>
                        <!-- Valor final -->
                        <text x="95" y="58" text-anchor="end" class="text-[8px] fill-gray-800 dark:fill-white">
                            {{ gauge.max.toFixed(2) }}
                        </text>
                        <!-- Línea intermedia -->
                        <line :x1="50 - 45 * Math.cos(Math.PI * 0.75)" :y1="50 - 45 * Math.sin(Math.PI * 0.75)"
                            :x2="50 - 35 * Math.cos(Math.PI * 0.75)" :y2="50 - 35 * Math.sin(Math.PI * 0.75)"
                            stroke="black" stroke-width="2" />
                        <!-- Valor intermedio -->
                        <text :x="50 - 52 * Math.cos(Math.PI * 0.75)" :y="50 - 52 * Math.sin(Math.PI * 0.75)"
                            text-anchor="middle" class="text-[10px] fill-gray-800 dark:fill-white">
                            {{ ((gauge.max - gauge.min) * 0.75 + gauge.min).toFixed(1) }}
                        </text>
                        <!-- Texto central -->
                        <text x="50" y="50" text-anchor="middle"
                            class="text-2xl font-bold fill-gray-800 dark:fill-white" dy="-2">
                            {{ gauge.value.toFixed(2) }}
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
                <p class="text-3xl font-bold">{{ promedioCarga.toFixed(2) }}</p>
            </div>
            <div class="text-center">
                <p class="text-lg font-semibold">Tiempo promedio de descarga</p>
                <p class="text-3xl font-bold">{{ promedioDescarga.toFixed(2) }}</p>
            </div>
            <div class="text-center">
                <p class="text-lg font-semibold">Tiempo promedio de congelado</p>
                <p class="text-3xl font-bold">{{ promedioCongelado.toFixed(2) }}</p>
            </div>
            <div class="text-center">
                <p class="text-lg font-semibold">Tiempo promedio de enfriado</p>
                <p class="text-3xl font-bold">{{ promedioEnfriado.toFixed(2) }}</p>
            </div>
        </div>
        <!-- Tabla de datos -->
        <div class="mb-8 overflow-x-auto">
            <table class="min-w-full bg-white dark:bg-gray-700 shadow-md rounded-lg overflow-hidden">
                <thead class="bg-gray-200 dark:bg-gray-600">
                    <tr>
                        <th class="py-2 px-4 text-left text-gray-700 dark:text-gray-300">Tipo</th>
                        <th v-for="i in 5" :key="`th-t${i}`"
                            class="py-2 px-4 text-right text-gray-700 dark:text-gray-300">Kilos Prom. T{{ i }}</th>
                        <th class="py-2 px-4 text-right text-gray-700 dark:text-gray-300">N° Carros</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(row, index) in tableData" :key="index">
                        <td class="py-2 px-4 font-semibold text-gray-800 dark:text-gray-200">{{ row.tipo }}</td>
                        <td v-for="(value, i) in row.kilos" :key="`td-${index}-${i}`"
                            class="py-2 px-4 text-right text-gray-800 dark:text-gray-200">
                            {{ value.toFixed(2) }}
                        </td>
                        <td class="py-2 px-4 text-right text-gray-800 dark:text-gray-200">{{ row.carros.toFixed(2) }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <!-- Gráfico Gantt -->
        <div class="mb-8">
            <h3 class="text-lg font-semibold mb-2 text-gray-800 dark:text-white">Programación de Túneles</h3>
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
                            <div v-for="(operation, opIndex) in tunnel" :key="`op-${index}-${opIndex}`"
                                class="absolute h-full" :style="{
                                    left: `${operation.start * 100 / 24}%`,
                                    width: `${(operation.end - operation.start) * 100 / 24}%`,
                                    backgroundColor: getOperationColor(operation.type)
                                }">
                                <span class="text-xs text-white p-1">{{ operation.type }} - {{ operation.kilos }} Kilos
                                    - {{ operation.carros }} Carros</span>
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
