<template>
  <div>
    <Card title="Crear Widgets">
      <template #main>
        <BaseSelect
          v-model:value="selectedWidget"
          :options="widgetsTypes"
          placeholder="Seleccione el tipo de widget"
          label-field="name"
          class="w-2/5 mb-2"
        />
        <!-- Numberchart Form -->
        <div
          v-if="selectedWidget === 'rtnumberchart'"
          class="flex justify-between"
        >
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
              id="name"
              v-model="ncconfig.variableFullName"
              label="Nombre de Variable"
              placeholder="Ingrese el nombre de la variable"
              class="w-full"
            />
            <BaseInput
              id="unit"
              v-model="ncconfig.unit"
              label="Unidad de medida"
              placeholder="Ingrese la unidad de medida"
            />
            <BaseInput
              id="decimals"
              v-model="ncconfig.decimalPlaces"
              input-type="number"
              label="Decimales"
              class="w-full"
              placeholder="Ingrese el numero de decimales"
            />
            <BaseInput
              id="frequency"
              v-model="ncconfig.frequency"
              input-type="number"
              label="Frecuencia de actualización"
              class="w-full"
              placeholder="Ingrese la frecuencia de actualización"
            />
            <BaseInput
              id="max"
              v-model="ncconfig.max"
              input-type="number"
              label="Valor máximo"
              class="w-full"
              placeholder="Ingrese el valor máximo del eje y"
            />
            <BaseInput
              id="min"
              v-model="ncconfig.min"
              input-type="number"
              label="Valor mínimo"
              class="w-full"
              placeholder="Ingrese el valor mínimo del eje y"
            />
            <BaseSelect
              v-model:value="ncconfig.icon"
              :options="icons"
              placeholder="Seleccione un icono"
              label-field="name"
            />
            <BaseSelect
              v-model:value="ncconfig.font"
              :options="fontSizes"
              placeholder="Seleccione el tamaño de la fuente"
              label-field="name"
            />
            <BaseSelect
              v-model:value="ncconfig.fontColor"
              :options="fontColors"
              placeholder="Seleccione color"
              label-field="name"
            />
            <BaseSelect
              v-model:value="ncconfig.width"
              :options="widgetSizes"
              placeholder="Seleccione el tamaño"
              label-field="name"
            />
          </div>
          <rtnumberchart class="w-1/2" :config="ncconfig" />
        </div>
        <!-- Indicator Form -->
        <div v-if="selectedWidget === 'indicator'" class="flex justify-between">
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
              id="name"
              v-model="indicatorConfig.variableFullName"
              label="Nombre de Variable"
              placeholder="Ingrese el nombre de la variable"
              class="w-full"
            />
            <BaseSelect
              v-model:value="indicatorConfig.icon"
              :options="icons"
              placeholder="Seleccione un icono"
              label-field="name"
            />
            <BaseSelect
              v-model:value="indicatorConfig.font"
              :options="fontSizes"
              placeholder="Seleccione el tamaño de la fuente"
              label-field="name"
            />
            <BaseSelect
              v-model:value="indicatorConfig.fontColor"
              :options="fontColors"
              placeholder="Seleccione color"
              label-field="name"
            />
            <BaseSelect
              v-model:value="indicatorConfig.width"
              :options="widgetSizes"
              placeholder="Seleccione el tamaño"
              label-field="name"
            />
          </div>
          <indicatorWidget class="w-1/2" :config="indicatorConfig" />
        </div>
        <!-- Switch Form -->
        <div v-if="selectedWidget === 'switch'" class="flex justify-between">
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
              id="name"
              v-model="switchconfig.variableFullName"
              label="Nombre de Variable"
              placeholder="Ingrese el nombre de la variable"
              class="w-full"
            />
            <BaseSelect
              v-model:value="switchconfig.icon"
              :options="icons"
              placeholder="Seleccione un icono"
              label-field="name"
            />
            <BaseSelect
              v-model:value="switchconfig.font"
              :options="fontSizes"
              placeholder="Seleccione el tamaño de la fuente"
              label-field="name"
            />
            <BaseSelect
              v-model:value="switchconfig.fontColor"
              :options="fontColors"
              placeholder="Seleccione color"
              label-field="name"
            />
            <BaseSelect
              v-model:value="switchconfig.width"
              :options="widgetSizes"
              placeholder="Seleccione el tamaño"
              label-field="name"
            />
          </div>
          <switchwidget class="w-1/2" :config="switchconfig" />
        </div>
        <!-- Button Form -->
        <div v-if="selectedWidget === 'button'" class="flex justify-between">
          <div class="flex flex-col gap-4 w-2/5">
            <BaseInput
              id="name"
              v-model="buttonconfig.variableFullName"
              label="Nombre de Variable"
              placeholder="Ingrese el nombre de la variable"
              class="w-full"
            />
            <BaseInput
              id="message"
              v-model="buttonconfig.message"
              label="Mensaje"
              placeholder="Ingrese el mensaje de envio"
            />
            <BaseInput
              id="textButton"
              v-model="buttonconfig.textButton"
              label="Texto del botón"
              placeholder="Ingrese el texto del botón"
            />
            <BaseSelect
              v-model:value="buttonconfig.icon"
              :options="icons"
              placeholder="Seleccione un icono"
              label-field="name"
            />
            <BaseSelect
              v-model:value="buttonconfig.font"
              :options="fontSizes"
              placeholder="Seleccione el tamaño de la fuente"
              label-field="name"
            />
            <BaseSelect
              v-model:value="buttonconfig.fontColor"
              :options="fontColors"
              placeholder="Seleccione color"
              label-field="name"
            />
            <BaseSelect
              v-model:value="buttonconfig.width"
              :options="widgetSizes"
              placeholder="Seleccione el tamaño"
              label-field="name"
            />
          </div>
          <buttonwidget class="w-1/2" :config="buttonconfig" />
        </div>
        <!-- Save Widget -->
        <div class="flex justify-end px-3 gap-2">
          <BaseButton
            v-if="!editbuttons"
            class="px-5 py-3"
            @click="saveWidget()"
          >
            <template #name> Crear Widget </template>
          </BaseButton>
          <BaseButton
            v-if="editbuttons"
            class="px-5 py-3"
            @click="updateWidget()"
          >
            <template #name> Guardar Cambios </template>
          </BaseButton>
          <BaseButton
            v-if="editbuttons"
            class="px-5 py-3"
            @click="cancelUpdateWidget"
          >
            <template #name> Cancelar Cambios </template>
          </BaseButton>
        </div>
      </template>
    </Card>
    <Card class="mt-4" title="Guargar Template">
      <template #main>
        <div class="flex flex-wrap gap-4 mt-4">
          <BaseInput
            v-model="template.name"
            class="w-[40%]"
            placeholder="Ingrese el nombre del template"
          />
          <BaseInput
            v-model="template.description"
            class="w-[58%]"
            placeholder="Ingrese una descripción del template "
          />
          <div class="flex w-full justify-end">
            <BaseButton class="py-3 px-4" @click="saveTemplate()">
              <template #name> Guardar Template </template>
            </BaseButton>
          </div>
        </div>
      </template>
    </Card>
    <div class="w-full flex flex-wrap gap-4 mt-4">
      <div
        v-for="(widget, index) in widgets"
        :key="index"
        :class="[widget.width]"
      >
        <BaseButton class="p-1 mr-1" @click="deleteWidget(index)">
          <template #name>
            <IconTrash class="w-6 h-6" />
          </template>
        </BaseButton>
        <BaseButton class="p-1" @click="editWidget(index)">
          <template #name>
            <IconEdit class="w-6 h-6" />
          </template>
        </BaseButton>
        <rtnumberchart
          v-if="widget.widget === 'rtnumberchart'"
          :config="widget"
        />
        <indicatorWidget
          v-if="widget.widget === 'indicator'"
          :config="widget"
        />
        <switchwidget v-if="widget.widget === 'switch'" :config="widget" />
        <buttonwidget v-if="widget.widget === 'button'" :config="widget" />
      </div>
    </div>
  </div>
</template>
<script setup>
import { IconTrash, IconEdit } from '@tabler/icons-vue'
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
const editTemplate = templateStore.getTemplateById(
  router.currentRoute.value.params.id
)
const template = ref({
  name: '',
  description: ''
})
onMounted(() => {
  template.value.name = editTemplate.name
  template.value.description = editTemplate.description
  widgets.value = editTemplate.widgets
})
const ncconfig = ref({
  variableFullName: '',
  variable: '',
  selectedDevice: {
    name: 'Office',
    dId: 'OFF_2023'
  },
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
  width: 'w-full',
  demo: true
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

const widgets = ref([])
const editbuttons = ref(false)
widgets.value = editTemplate.widgets
const selectedWidget = ref(null)

const widgetsTypes = ref([
  { id: 1, name: 'Grafico de Linea', value: 'rtnumberchart' },
  { id: 2, name: 'Gauge', value: 'gaugechart' },
  { id: 3, name: 'Indicador', value: 'indicator' },
  { id: 3, name: 'Switch', value: 'switch' },
  { id: 3, name: 'Botón', value: 'button' }
])
const icons = ref([
  { id: 1, name: 'Temperatura', value: 'temperature' },
  { id: 3, name: 'Sol', value: 'sun' },
  { id: 2, name: 'Molino', value: 'windmill' },
  { id: 3, name: 'Olas', value: 'ripple' },
  { id: 3, name: 'Gota', value: 'droplet' },
  { id: 3, name: 'Lluvia', value: 'cloudrain' }
])
const fontSizes = ref([
  { id: 1, name: 'Pequeño', value: 'text-sm' },
  { id: 2, name: 'Mediano', value: 'text-lg' },
  { id: 3, name: 'Grande', value: 'text-2xl' }
])
const fontColors = ref([
  { id: 1, name: 'Rojo', value: '#e14dca' },
  { id: 2, name: 'Verde', value: '#08f0c1' },
  { id: 3, name: 'Azul', value: '#0a8df0' }
])
const widgetSizes = ref([
  { id: 1, name: 'Pequeño', value: 'w-[23.9%]' },
  { id: 2, name: 'Mediano', value: 'w-[49%]' },
  { id: 3, name: 'Grande', value: 'w-full' }
])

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

const editWidget = (index) => {
  selectedWidget.value = widgets.value[index].widget
  editbuttons.value = true
  switch (widgets.value[index].widget) {
    case 'rtnumberchart':
      ncconfig.value = widgets.value[index]

      break
    case 'indicator':
      indicatorConfig.value = widgets.value[index]
      break
    case 'switch':
      switchconfig.value = widgets.value[index]
      break
    case 'button':
      buttonconfig.value = widgets.value[index]
      break
    default:
      break
  }
}
const updateWidget = () => {
  switch (selectedWidget.value) {
    case 'rtnumberchart':
      widgets.value[
        widgets.value.findIndex(
          (item) => item.variable === ncconfig.value.variable
        )
      ] = ncconfig.value
      break
    case 'indicator':
      widgets.value[
        widgets.value.findIndex(
          (item) => item.variable === indicatorConfig.value.variable
        )
      ] = indicatorConfig.value
      break
    case 'switch':
      widgets.value[
        widgets.value.findIndex(
          (item) => item.variable === switchconfig.value.variable
        )
      ] = switchconfig.value
      break
    case 'button':
      widgets.value[
        widgets.value.findIndex(
          (item) => item.variable === buttonconfig.value.variable
        )
      ] = buttonconfig.value
      break
    default:
      break
  }
  editbuttons.value = false
}
const cancelUpdateWidget = () => {
  switch (selectedWidget.value) {
    case 'rtnumberchart':
      ncconfig.value =
        widgets.value[
          widgets.value.findIndex(
            (item) => item.variable === ncconfig.value.variable
          )
        ]
      break
    case 'indicator':
      indicatorConfig.value =
        widgets.value[
          widgets.value.findIndex(
            (item) => item.variable === indicatorConfig.value.variable
          )
        ]
      break
    case 'switch':
      switchconfig.value =
        widgets.value[
          widgets.value.findIndex(
            (item) => item.variable === switchconfig.value.variable
          )
        ]
      break
    case 'button':
      buttonconfig.value =
        widgets.value[
          widgets.value.findIndex(
            (item) => item.variable === buttonconfig.value.variable
          )
        ]
      break
    default:
      break
  }
  editbuttons.value = false
  selectedWidget.value = ''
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
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        await templateStore.updateTemplate(
          router.currentRoute.value.params.id,
          { ...template.value, widgets: widgets.value }
        )
        Swal.fire({
          title: 'Success',
          text: 'Plantilla guardada',
          icon: 'success'
        })
        router.push({ name: 'templates' })
      } catch (error) {
        Swal.fire({
          title: 'Error',
          text: 'Ocurrio un error al guardar la plantilla',
          icon: 'error'
        })
      }
    }
  })
}
</script>
