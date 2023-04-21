<template>
  <div>
    <Card title="Crear Widgets">
      <template #main>
        <label class="text-sm text-gray-500">Tipo de Widget</label>
        <el-select
          v-model="selectedWidget"
          placeholder="Seleccione el tipo de widget"
          class="w-2/5 mb-2"
        >
          <el-option
            v-for="item in widgetsTypes"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <!-- Numberchart Form -->
        <div
          v-if="selectedWidget === 'numberchart'"
          class="flex justify-between"
        >
          <div class="flex flex-col gap-1 w-2/5">
            <div>
              <label class="text-sm text-gray-500" for="name"
                >Nombre de Variable</label
              >
              <BaseInput
                id="name"
                v-model="ncconfig.variableFullName"
                placeholder="Ingrese el nombre de la variable"
                class="w-full"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="unit"
                >Unidad de medida</label
              >
              <BaseInput
                id="unit"
                v-model="ncconfig.unit"
                placeholder="Ingrese la unidad de medida"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="decimals"
                >Decimales</label
              >
              <BaseInput
                id="decimals"
                v-model="ncconfig.decimalPlaces"
                input-type="number"
                placeholder="Ingrese el numero de decimales"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="frequency"
                >Frecuencia de actualización</label
              >
              <BaseInput
                id="frequency"
                v-model="ncconfig.frequency"
                input-type="number"
                placeholder="Ingrese la frecuencia de actualización"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="max"
                >Valor máximo</label
              >
              <BaseInput
                id="max"
                v-model="ncconfig.max"
                input-type="number"
                placeholder="Ingrese el valor máximo del eje y"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="min"
                >Valor mínimo</label
              >
              <BaseInput
                id="min"
                v-model="ncconfig.min"
                input-type="number"
                placeholder="Ingrese el valor mínimo del eje y"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="icon">Icono</label>
              <el-select
                v-model="ncconfig.icon"
                placeholder="Seleccione un icono"
                class="w-full"
              >
                <el-option
                  v-for="item in icons"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="font"
                >Tamaño de la fuente</label
              >
              <el-select
                v-model="ncconfig.font"
                placeholder="Seleccione el tamaño de la fuente"
                class="w-full"
              >
                <el-option
                  v-for="item in fontSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="fontColor"
                >Color de la fuente</label
              >
              <el-select
                v-model="ncconfig.fontColor"
                placeholder="Seleccione color"
                class="w-full"
              >
                <el-option
                  v-for="item in fontColors"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="width">Tamaño</label>
              <el-select
                v-model="ncconfig.width"
                placeholder="Seleccione el tamaño"
                class="w-full"
              >
                <el-option
                  v-for="item in widgetSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
          </div>
          <rtnumberchart class="w-1/2" :config="ncconfig" />
        </div>
        <!-- Indicator Form -->
        <div v-if="selectedWidget === 'indicator'" class="flex justify-between">
          <div class="flex flex-col gap-1 w-2/5">
            <div>
              <label class="text-sm text-gray-500" for="name"
                >Nombre de Variable</label
              >
              <BaseInput
                id="name"
                v-model="indicatorConfig.variableFullName"
                placeholder="Ingrese el nombre de la variable"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="icon">Icono</label>
              <el-select
                v-model="indicatorConfig.icon"
                placeholder="Seleccione un icono"
                class="w-full"
              >
                <el-option
                  v-for="item in icons"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="font"
                >Tamaño de la fuente</label
              >
              <el-select
                v-model="indicatorConfig.font"
                placeholder="Seleccione el tamaño de la fuente"
                class="w-full"
              >
                <el-option
                  v-for="item in fontSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="fontColor"
                >Color de la fuente</label
              >
              <el-select
                v-model="indicatorConfig.fontColor"
                placeholder="Seleccione color"
                class="w-full"
              >
                <el-option
                  v-for="item in fontColors"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="width">Tamaño</label>
              <el-select
                v-model="indicatorConfig.width"
                placeholder="Seleccione el tamaño"
                class="w-full"
              >
                <el-option
                  v-for="item in widgetSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
          </div>
          <indicatorWidget class="w-1/2" :config="indicatorConfig" />
        </div>
        <!-- Switch Form -->
        <div v-if="selectedWidget === 'switch'" class="flex justify-between">
          <div class="flex flex-col gap-1 w-2/5">
            <div>
              <label class="text-sm text-gray-500" for="name"
                >Nombre de Variable</label
              >
              <BaseInput
                id="name"
                v-model="switchconfig.variableFullName"
                placeholder="Ingrese el nombre de la variable"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500">Icono</label>
              <el-select
                v-model="switchconfig.icon"
                placeholder="Seleccione icono"
                class="w-full"
              >
                <el-option
                  v-for="item in icons"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="font"
                >Tamaño de la fuente</label
              >
              <el-select
                v-model="switchconfig.font"
                placeholder="Seleccione el tamaño de la fuente"
                class="w-full"
              >
                <el-option
                  v-for="item in fontSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="fontColor"
                >Color de la fuente</label
              >
              <el-select
                v-model="switchconfig.fontColor"
                placeholder="Seleccione color"
                class="w-full"
              >
                <el-option
                  v-for="item in fontColors"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="width">Tamaño</label>
              <el-select
                v-model="switchconfig.width"
                placeholder="Seleccione el tamaño"
                class="w-full"
              >
                <el-option
                  v-for="item in widgetSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
          </div>
          <switchwidget class="w-1/2" :config="switchconfig" />
        </div>
        <!-- Button Form -->
        <div v-if="selectedWidget === 'button'" class="flex justify-between">
          <div class="flex flex-col gap-1 w-2/5">
            <div>
              <label class="text-sm text-gray-500" for="name"
                >Nombre de Variable</label
              >
              <BaseInput
                id="name"
                v-model="buttonconfig.variableFullName"
                placeholder="Ingrese el nombre de la variable"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="message">Mensaje</label>
              <BaseInput
                id="message"
                v-model="buttonconfig.message"
                placeholder="Ingrese el mensaje de envio"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500" for="textButton"
                >Texto del botón</label
              >
              <BaseInput
                id="textButton"
                v-model="buttonconfig.textButton"
                placeholder="Ingrese el texto del botón"
              />
            </div>
            <div>
              <label class="text-sm text-gray-500">Icono</label>
              <el-select
                v-model="buttonconfig.icon"
                placeholder="Seleccione icono"
                class="w-full"
              >
                <el-option
                  v-for="item in icons"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="colorButton"
                >Color del botón</label
              >
              <el-select
                v-model="buttonconfig.fontColor"
                placeholder="Seleccione color"
                class="w-full"
              >
                <el-option
                  v-for="item in fontColors"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500" for="font"
                >Tamaño de la fuente</label
              >
              <el-select
                v-model="buttonconfig.font"
                placeholder="Seleccione el tamaño de la fuente"
                class="w-full"
              >
                <el-option
                  v-for="item in fontSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
            <div>
              <label class="text-sm text-gray-500">Tamaño</label>
              <el-select
                v-model="buttonconfig.width"
                placeholder="Seleccione el tamaño"
                class="w-full"
              >
                <el-option
                  v-for="item in widgetSizes"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </div>
          </div>
          <buttonwidget class="w-1/2" :config="buttonconfig" />
        </div>
        <!-- Save Widget -->
        <div class="flex justify-end px-3">
          <BaseButton class="px-6 py-4 mt-6" @click="saveWidget()">
            <template #name> Guardar </template>
          </BaseButton>
        </div>
      </template>
    </Card>
    <Card class="mt-4" title="Guargar Template">
      <template #main>
        <div class="flex flex-wrap gap-1 mt-4">
          <div class="w-[40%]">
            <BaseInput
              v-model="template.name"
              placeholder="Ingrese el nombre del template"
            />
          </div>
          <div class="w-[40%]">
            <BaseInput
              v-model="template.description"
              placeholder="Ingrese una descripción del template "
            />
          </div>
          <div class="flex w-full justify-end">
            <BaseButton class="py-2 px-3" @click="saveTemplate()">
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
        class="min-w-[300px] flex-1"
        :class="widget.width"
      >
        <BaseButton class="p-1" @click="deleteWidget(index)">
          <template #name>
            <IconTrash class="w-5 h-5" />
          </template>
        </BaseButton>
        <rtnumberchart
          v-if="widget.widget === 'numberchart'"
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
import { IconTrash } from '@tabler/icons-vue'
import Swal from 'sweetalert2'
import { useRouter } from 'vue-router'
import rtnumberchart from '../../components/widgets/charts/AdminChart.vue'
import indicatorWidget from '../../components/widgets/indicator/index.vue'
import switchwidget from '../../components/widgets/switch/index.vue'
import buttonwidget from '../../components/widgets/button/index.vue'
import { randomCharacters } from '../../utils/functions'
import {
  widgetsTypes,
  icons,
  fontColors,
  fontSizes,
  nconfig,
  indConfig,
  swconfig,
  buconfig
} from '../../utils/template/constant'
import { useTemplateStore } from '~~/store/templates'

const router = useRouter()
const templateStore = useTemplateStore()
const ncconfig = ref(nconfig)
const indicatorConfig = ref(indConfig)
const switchconfig = ref(swconfig)
const buttonconfig = ref(buconfig)

const template = ref({
  name: '',
  description: ''
})

const widgets = ref([])
const selectedWidget = ref(null)

const saveWidget = () => {
  switch (selectedWidget.value) {
    case 'numberchart':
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
      templateStore.createTemplates({
        ...template.value,
        widgets: widgets.value
      })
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

const widgetSizes = [
  { label: 'Pequeño', value: 'w-[23.9%]' },
  { label: 'Mediano', value: 'w-[33%]' },
  { label: 'Grande', value: 'w-[49%]' },
  { label: 'Extra Grande', value: 'w-full' }
]
</script>
