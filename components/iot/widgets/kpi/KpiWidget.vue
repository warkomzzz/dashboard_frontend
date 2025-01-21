<script setup lang="ts">
import { computed, ref } from 'vue';
import type { WidgetElement, TableData, Gauge, Tunnel } from '@/interfaces/device';
import type { AverageTunnels, ProcessLogs, ProcessAverage } from '@/interfaces/process';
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

const { token } = useAuth()
const { data, execute } = useAsyncData<ProcessAverage[]>('averages', () => $fetch(`${config.BASE_URL_API}/process-averages`, {
    headers: {
        Authorization: token.value!,
    },
    query: {
        dId: props.config[0].selectedDevice?.dId,
    }
}), {
})

const { data: averageTunnels, execute: averageTunnelsExecute } = await useAsyncData<AverageTunnels>('averages-tunnels', () => $fetch(`${config.BASE_URL_API}/process-logs/average`, {
    headers: {
        Authorization: token.value!,
    },
    query: {
        dId: props.config[0].selectedDevice?.dId,
    }
}))

const { data: processLogs, execute: processLogsExecute } = await useAsyncData<ProcessLogs[][]>('process-logs', () => $fetch(`${config.BASE_URL_API}/process-logs/currentTurn`, {
    headers: {
        Authorization: token.value!,
    },
    query: {
        dId: props.config[0].selectedDevice?.dId,
    }
}))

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
        { type: products[2], start: 1, end: 5, kilos: weight[2], carros: carts[2] },
    ],
    [
        { type: products[5], start: 1, end: 3.5, kilos: weight[5], carros: carts[5] },
    ],
    [
        { type: products[8], start: 1, end: 3.5, kilos: weight[8], carros: carts[8] },
    ],
    [
        { type: products[11], start: 1, end: 3.5, kilos: weight[11], carros: carts[11] },
    ],
    [
        { type: products[14], start: 1, end: 3.5, kilos: weight[14], carros: carts[14] },
    ]
])

watch(averageTunnels as Ref<AverageTunnels>, (newData: AverageTunnels) => {
    const averageWeightFilete = newData.resultAverageWeight.filter(item => item.product === 'Filete')
    const averageWeightEntero = newData.resultAverageWeight.filter(item => item.product === 'Entero')

    const averageCartsFilete = newData.resultAverageCart.find(item => item.product === 'Filete')
    const averageCartsEntero = newData.resultAverageCart.find(item => item.product === 'Entero')

    averageWeightFilete.forEach(item => {
        if (item.tunnel === 'TUNEL 1') kilosFilete.value[0].kilos = item.average
        else if (item.tunnel === 'TUNEL 2') kilosFilete.value[1].kilos = item.average
        else if (item.tunnel === 'TUNEL 3') kilosFilete.value[2].kilos = item.average
        else if (item.tunnel === 'TUNEL 4') kilosFilete.value[3].kilos = item.average
        else if (item.tunnel === 'TUNEL 5') kilosFilete.value[4].kilos = item.average
    })

    averageWeightEntero.forEach(item => {
        if (item.tunnel === 'TUNEL 1') kilosEntero.value[0].kilos = item.average
        else if (item.tunnel === 'TUNEL 2') kilosEntero.value[1].kilos = item.average
        else if (item.tunnel === 'TUNEL 3') kilosEntero.value[2].kilos = item.average
        else if (item.tunnel === 'TUNEL 4') kilosEntero.value[3].kilos = item.average
        else if (item.tunnel === 'TUNEL 5') kilosEntero.value[4].kilos = item.average
    })

    averageCartsFileteRef.value = averageCartsFilete?.average ?? 0
    averageCartsEnteroRef.value = averageCartsEntero?.average ?? 0
}, { immediate: true })

watch(processLogs as Ref<ProcessLogs[][]>, (newData: ProcessLogs[][]) => {
    newData.forEach((row, rowIndex) => {
        if (!tunnels.value[rowIndex]) {
            tunnels.value[rowIndex] = [];
        }

        tunnels.value[rowIndex] = row.map((tunnel, colIndex) => {
            const startTime = new Date(tunnel.startTime);
            const start = startTime.getHours() + (startTime.getMinutes() / 60) - 1;
            const startValidate = start <= 0 ? 0 : start;

            const end = startValidate + (tunnel.data.time / 60);


            return {
                type: tunnel.state,
                start: startValidate,
                end,
                kilos: tunnel.data.weight,
                carros: tunnel.data.cart,
            };
        })
    })

}, { immediate: true })

// Ahora usamos los valores computados en tableData
const tableData = ref<TableData[]>([
    {
        tipo: 'FILETE',
        kilos: kilosFilete.value.map(item => ({ tunnel: item.tunnel, kilos: item.kilos })),
        carros: averageCartsFileteRef.value,
    },
    {
        tipo: 'ENTERO',
        kilos: kilosEntero.value,
        carros: averageCartsEnteroRef.value
    },
]);

const promedioCarga = ref<number>(0)
const promedioDescarga = ref<number>(0)
const promedioCongelado = ref<number>(0)
const promedioEnfriado = ref<number>(0)
const promedioDeshielo = ref<number>(0)

const gauges = ref<Gauge[]>([
    { title: 'Porcentaje de Eficiencia. \n%', value: 0, min: 0, max: 950, label: '', color: '#ffe000' },
    { title: 'Tasa de Congelación. \nReal vs Nominal', value: 0, min: 0, max: 100, label: '', color: '#3498db' },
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
        gauges.value[0].value = isNaN(newData[0]?.efficiency) ? +Number(0).toFixed(2) : +newData[0]?.efficiency.toFixed(2)
        gauges.value[1].value = isNaN(newData[0]?.freezedRate) ? +Number(0).toFixed(2) : +newData[0]?.freezedRate.toFixed(2)
        gauges.value[2].value = isNaN(Number(newData[0]?.operations.find(item => item.product.toLowerCase() === 'filete')?.average)) ? Number(0) : Number(newData[0]?.operations.find(item => item.product.toLowerCase() === 'filete')?.average)
        gauges.value[3].value = isNaN(Number(newData[0]?.operations.find(item => item.product.toLowerCase() === 'entero')?.average)) ? Number(0) : Number(newData[0]?.operations.find(item => item.product.toLowerCase() === 'entero')?.average)
    }
}, { immediate: true })

onMounted(async () => {

    await execute()
    await averageTunnelsExecute()
    await processLogsExecute()

    if (topic.value) {
        eventBus.on(topic.value, (data) => {
            const processAverageData = data as ProcessAverage;
            handleEvent(processAverageData);
        });
    } else {
        console.warn("Topic.value es 'Undefined'.");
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
        gauges.value[1].value = Number(data?.operations.find(item => item.product.toLowerCase() === 'filete')?.average) || 0
        gauges.value[2].value = Number(data?.operations.find(item => item.product.toLowerCase() === 'entero')?.average) || 0
        gauges.value[3].value = data?.freezedRate ?? 0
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
    hours.push('23:59');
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
                        <text x="5" y="58" text-anchor="start"
                            class="text-[8px] fill-gray-800 dark:fill-white">0.00</text>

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
                            text-anchor="middle" :font-size="gauge.title.includes('Tasa de Congelación') ? 8 : 10"
                            class="fill-gray-800 dark:fill-white">
                            {{
                                gauge.title.includes('Porcentaje de Eficiencia')
                                    ? '100%'
                                    : gauge.title.includes('Tasa de Congelación')
                                        ? '875kg/h.'
                                        : ((gauge.max - gauge.min) * 0.75 + gauge.min).toFixed(1)
                            }}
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
            <div class="text-center">
                <p class="text-lg font-semibold">Nro cargas entre deshielo</p>
                <p class="text-3xl font-bold">0
                    <text x="50" y="50" text-anchor="middle" class="text-lg fill-gray-800 dark:fill-white" dy="12">
                        cargas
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
                        <th v-for="i in 5" :key="`th-t${i}`"
                            class="py-2 px-4 text-right text-gray-700 dark:text-gray-300">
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
                            <div v-for="(operation, opIndex) in tunnel" :key="`op-${index}-${opIndex}`"
                                class="absolute h-full" :style="{
                                    left: `${operation.start * 100 / 24}%`,
                                    width: `${(operation.end - operation.start) * 100 / 24}%`,
                                    backgroundColor: getOperationColor(operation.type)
                                }">
                                <UTooltip
                                    class="w-full h-full cursor-pointer border-[0.5px] dark:border-gray-300 border-gray-700"
                                    :ui="{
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
                                                - {{ operation.carros }} Carros</span>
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
