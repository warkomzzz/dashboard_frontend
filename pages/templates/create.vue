<template>
  <div>
    <Card title="Crear Widgets">
      <template #main>
        <BaseSelect :data="widgetsTypes" label="Tipo de Widget" class="w-2/5 mb-2" @selected="selectedWidgetType"/>
        <!-- Numberchart Form -->
        <div v-if="selectedWidget === 'rtnumberchart'" class="flex justify-between">
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
            id="name" v-model="ncconfig.variableFullName" label="Nombre de Variable" placeholder="Ingrese el nombre de la variable"
              class="w-full" />
            <BaseInput id="unit" v-model="ncconfig.unit" label="Unidad de medida" placeholder="Ingrese la unidad de medida" />
            <BaseInput id="decimals" v-model="ncconfig.decimalPlaces" input-type="number" label="Decimales" class="w-full" placeholder="Ingrese el numero de decimales" />
            <BaseInput
            id="frequency" v-model="ncconfig.frequency" input-type="number" label="Frecuencia de actualización"
              class="w-full" placeholder="Ingrese la frecuencia de actualización" />
            <BaseInput id="max" v-model="ncconfig.max" input-type="number" label="Valor máximo" class="w-full" placeholder="Ingrese el valor máximo del eje y"/>
            <BaseInput id="min" v-model="ncconfig.min" input-type="number" label="Valor mínimo" class="w-full" placeholder="Ingrese el valor mínimo del eje y"/>
            <BaseSelect label="Icono" :data="icons" @selected="selectedIconValueNcconfig" />
            <BaseSelect label="Tamaño de fuente" :data="fontSizes" @selected="selectedFontValueNcconfig" />
            <BaseSelect label="Color de fuente" :data="fontColors" @selected="selectedColorValueNcconfig" />
            <BaseSelect label="Tamaño de widget" :data="widgetSizes" @selected="selectedWidgetSizeNcconfig" />
          </div>
          <rtnumberchart class="w-1/2" :config="ncconfig" />
        </div>
        <!-- Indicator Form -->
        <div v-if="selectedWidget === 'indicator'" class="flex justify-between">
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
            id="name" v-model="indicatorConfig.variableFullName" label="Nombre de Variable" placeholder="Ingrese el nombre de la variable"
              class="w-full" />
            <BaseSelect label="Icono" :data="icons" @selected="selectedIconValueIndicator" />
            <BaseSelect label="Tamaño de fuente" :data="fontSizes" @selected="selectedFontValueIndicator" />
            <BaseSelect label="Color de fuente" :data="fontColors" @selected="selectedColorValueIndicator" />
            <BaseSelect label="Tamaño de widget" :data="widgetSizes" @selected="selectedWidgetSizeIndicator" />
          </div>
          <indicatorWidget class="w-1/2" :config="indicatorConfig" />
        </div>
        <!-- Switch Form -->
        <div v-if="selectedWidget === 'switch'" class="flex justify-between">
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
            id="name" v-model="switchconfig.variableFullName" label="Nombre de Variable" placeholder="Ingrese el nombre de la variable"
              class="w-full" />
            <BaseSelect label="Icono" :data="icons" @selected="selectedIconValueSwitch" />
            <BaseSelect label="Tamaño de fuente" :data="fontSizes" @selected="selectedFontValueSwitch" />
            <BaseSelect label="Color de fuente" :data="fontColors" @selected="selectedColorValueSwitch" />
            <BaseSelect label="Tamaño de widget" :data="widgetSizes" @selected="selectedWidgetSizeSwitch" />
          </div>
          <switchwidget class="w-1/2" :config="switchconfig" />
        </div>
        <!-- Button Form -->
        <div v-if="selectedWidget === 'button'" class="flex justify-between">
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
            id="name" v-model="buttonconfig.variableFullName" label="Nombre de Variable" placeholder="Ingrese el nombre de la variable"
              class="w-full" />
            <BaseInput id="message" v-model="buttonconfig.message" label="Mensaje" placeholder="Ingrese el mensaje de envio" />
            <BaseInput id="textButton" v-model="buttonconfig.textButton" label="Texto del botón" placeholder="Ingrese el texto del botón"/>
            <BaseSelect label="Icono" :data="icons" @selected="selectedIconValueButton" />
            <BaseSelect label="Tamaño de fuente" :data="fontSizes" @selected="selectedFontValueButton" />
            <BaseSelect label="Color de fuente" :data="fontColors" @selected="selectedColorValueButton" />
            <BaseSelect label="Tamaño de widget" :data="widgetSizes" @selected="selectedWidgetSizeButton" />
          </div>
          <buttonwidget class="w-1/2" :config="buttonconfig" />
        </div>
        <!-- Save Widget -->
        <div class="flex justify-end px-3">
          <BaseButton
          class=" px-6 py-4"
          @click="saveWidget()">
            <template #name>
              Guardar
            </template>
          </BaseButton>
        </div>
      </template>
    </Card>
    <Card class="mt-4" title="Guargar Template">
      <template #main>
        <div class="flex flex-wrap gap-4 mt-4">
          <BaseInput v-model="template.name" class="w-[40%]" placeholder="Ingrese el nombre del template"/>
          <BaseInput v-model="template.description" class="w-[58%]" placeholder="Ingrese una descripción del template "/>
          <div class="flex w-full justify-end">
            <BaseButton
            class="py-2 px-3"
            @click="saveTemplate()"
            >
              <template #name>
                Guardar Template
              </template>
            </BaseButton>
          </div>
        </div>
      </template>
    </Card>
    <div class="w-full flex flex-wrap gap-4 mt-4">
      <div
        v-for="(widget, index) in widgets"
        :key="index" :class="[widget.width]">
        <BaseButton class="p-1" @click="deleteWidget(index)">
          <template #name>
            <IconTrash class="w-6 h-6"/>
          </template>
        </BaseButton>
        <rtnumberchart v-if="widget.widget === 'rtnumberchart'" :config="widget"/>
        <indicatorWidget v-if="widget.widget === 'indicator'" :config="widget"/>
        <switchwidget v-if="widget.widget === 'switch'" :config="widget"/>
        <buttonwidget v-if="widget.widget === 'button'" :config="widget"/>
      </div>
    </div>

  </div>
</template>
<script setup>
import { IconTrash } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import rtnumberchart from '../../components/widgets/charts/AdminChart.vue'
import indicatorWidget from '../../components/widgets/indicator/index.vue'
import switchwidget from '../../components/widgets/switch/index.vue'
import buttonwidget from '../../components/widgets/button/index.vue'
import { randomCharacters } from '../../utils/functions'
import { useTemplateStore } from '~~/store/templates'

const router = useRouter()
const templateStore = useTemplateStore()
const ncconfig = ref({
  variableFullName: '',
  variable: '',
  decimalPlaces: 2,
  unit: '°C',
  variableType: 'input',
  widget: 'rtnumberchart',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  chartTimeAgo: 60,
  frequency: 60,
  min: 0,
  max: 100,
  width: 'w-full'
})
const indicatorConfig = ref({
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
  variableType: 'input',
  widget: 'indicator',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  width: 'w-full'
})
const switchconfig = ref({
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
  message: '',
  variableType: 'output',
  widget: 'switch',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  width: 'w-full'
})
const buttonconfig = ref({
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
  message: '',
  variableType: 'output',
  widget: 'button',
  icon: 'temperature',
  font: 'text-lg',
  fontColor: '#e14dca',
  textButton: '',
  width: 'w-full'
})
const template = ref({
  name: '',
  description: ''
})

const widgets = ref([])
const selectedWidget = ref('')

const widgetsTypes = ref([
  { name: 'Seleccione el tipo de widget' },
  { id: 1, name: 'Grafico de Linea', value: 'rtnumberchart' },
  { id: 2, name: 'Gauge', value: 'gaugechart' },
  { id: 3, name: 'Indicador', value: 'indicator' },
  { id: 3, name: 'Switch', value: 'switch' },
  { id: 3, name: 'Botón', value: 'button' }
])
const icons = ref([
  { name: 'Seleccione el icono' },
  { id: 1, name: 'Temperatura', value: 'temperature' },
  { id: 3, name: 'Sol', value: 'sun' },
  { id: 2, name: 'Molino', value: 'windmill' },
  { id: 3, name: 'Olas', value: 'ripple' },
  { id: 3, name: 'Gota', value: 'droplet' },
  { id: 3, name: 'Lluvia', value: 'cloudrain' }
])
const fontSizes = ref([{ name: 'Seleccione el tamaño de la fuente', value: 'text-lg' }, { id: 1, name: 'Pequeño', value: 'text-sm' }, { id: 2, name: 'Mediano', value: 'text-lg' }, { id: 3, name: 'Grande', value: 'text-2xl' }])
const fontColors = ref([{ name: 'Seleccione el color de fuente' }, { id: 1, name: 'Rojo', value: '#e14dca' }, { id: 2, name: 'Verde', value: '#08f0c1' }, { id: 3, name: 'Azul', value: '#0a8df0' }])
const widgetSizes = ref([{ name: 'Seleccione el tamaño del widget' }, { id: 1, name: 'Pequeño', value: 'w-[23.9%]' }, { id: 2, name: 'Mediano', value: 'w-[49%]' }, { id: 3, name: 'Grande', value: 'w-full' }])

/* Selected Ncconfig */
const selectedIconValueNcconfig = (item) => {
  ncconfig.value.icon = item.value
}
const selectedFontValueNcconfig = (item) => {
  ncconfig.value.font = item.value
}
const selectedColorValueNcconfig = (item) => {
  ncconfig.value.fontColor = item.value
}
const selectedWidgetSizeNcconfig = (item) => {
  ncconfig.value.width = item.value
}
/* Selected Indicator */
const selectedIconValueIndicator = (item) => {
  indicatorConfig.value.icon = item.value
}
const selectedFontValueIndicator = (item) => {
  indicatorConfig.value.font = item.value
}
const selectedColorValueIndicator = (item) => {
  indicatorConfig.value.fontColor = item.value
}
const selectedWidgetSizeIndicator = (item) => {
  indicatorConfig.value.width = item.value
}
/* Selected Switch */
const selectedIconValueSwitch = (item) => {
  switchconfig.value.icon = item.value
}
const selectedFontValueSwitch = (item) => {
  switchconfig.value.font = item.value
}
const selectedColorValueSwitch = (item) => {
  switchconfig.value.fontColor = item.value
}
const selectedWidgetSizeSwitch = (item) => {
  switchconfig.value.width = item.value
}
/* Selected Button */
const selectedIconValueButton = (item) => {
  buttonconfig.value.icon = item.value
}
const selectedFontValueButton = (item) => {
  buttonconfig.value.font = item.value
}
const selectedColorValueButton = (item) => {
  buttonconfig.value.fontColor = item.value
}
const selectedWidgetSizeButton = (item) => {
  buttonconfig.value.width = item.value
}
const saveWidget = () => {
  switch (selectedWidget.value) {
    case 'rtnumberchart':
      ncconfig.value.variable = randomCharacters(10)
      widgets.value.push(JSON.parse(JSON.stringify(ncconfig.value)))
      break
    case 'indicator':
      indicatorConfig.value.variable = randomCharacters(10)
      widgets.value.push(JSON.parse(JSON.stringify(indicatorConfig.value)))
      break
    case 'switch':
      switchconfig.value.variable = randomCharacters(10)
      widgets.value.push(JSON.parse(JSON.stringify(switchconfig.value)))
      break
    case 'button':
      buttonconfig.value.variable = randomCharacters(10)
      widgets.value.push(JSON.parse(JSON.stringify(buttonconfig.value)))
      break
    default:
      break
  }
}
const deleteWidget = (index) => {
  widgets.value.splice(index, 1)
}
const selectedWidgetType = (item) => {
  selectedWidget.value = item.value
}

/* Save Template */
const saveTemplate = () => {
  Swal.fire({
    title: '¿Estas seguro?',
    text: 'Se guardara la plantilla',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    confirmButtonText: 'Si, guardar'
  }).then((result) => {
    if (result.isConfirmed) {
      templateStore.createTemplates({ ...template.value, widgets: widgets.value })
      template.value = {
        name: '',
        description: ''
      }
      Swal.fire({
        title: 'Guardado!',
        text: 'La plantilla se guardo correctamente',
        icon: 'success'
      }).then(() => {
        router.push({ name: 'templates' })
      })
    }
  })
}
</script>
