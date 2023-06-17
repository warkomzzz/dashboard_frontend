<template>
  <CardContainer title="Formulario de contacto">
    <template #main>
      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :rules="rules"
        label-width="120px"
        class="demo-ruleForm"
        :size="formSize"
        status-icon
      >
        <el-form-item label="Tu Nombre" prop="name">
          <el-input v-model="ruleForm.name" placeholder="Ingrese su nombre" />
        </el-form-item>
        <el-form-item label="Tu Email" prop="email">
          <el-input
            v-model="ruleForm.email"
            placeholder="Ingrese su correo electrónico"
          />
        </el-form-item>
        <el-form-item label="Tema" prop="topic">
          <el-select
            v-model="ruleForm.topic"
            placeholder="¿De que se trata su solicitud?"
            class="w-full"
          >
            <el-option label="¿Problemas con la plataforma?" value="issue" />
            <el-option
              label="¿Sugerencias que nos desea proporcionar?"
              value="suggestion"
            />
            <el-option label="¿Otro tipo de asunto o consulta" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="Asunto" prop="business">
          <el-input
            v-model="ruleForm.business"
            placeholder="Ingrese el asunto de sus solicitud"
          />
        </el-form-item>
        <el-form-item label="Mensaje" prop="message">
          <el-input v-model="ruleForm.message" type="textarea" />
        </el-form-item>
        <el-form-item>
          <div class="flex gap-1">
            <BaseButton class="p-2" @click="submitForm(ruleFormRef)">
              <template #name>Enviar</template>
            </BaseButton>
            <BaseButton
              class="p-2"
              color="gray"
              @click="resetForm(ruleFormRef)"
            >
              <template #name>Reiniciar</template>
            </BaseButton>
          </div>
        </el-form-item>
      </el-form>
    </template>
  </CardContainer>
</template>

<script lang="ts" setup>
import type { FormInstance, FormRules } from 'element-plus'
import Swal from 'sweetalert2'
import { sendMessage } from '~/utils/functions'

definePageMeta({
  layout: 'iot',
  title: 'Contacto',
  description: 'Contact page',
  middleware: ['authentication'],
})

const formSize = ref('default')
const ruleFormRef = ref<FormInstance>()
const ruleForm = reactive({
  name: '',
  email: '',
  business: '',
  topic: '',
  message: '',
})

const rules = reactive<FormRules>({
  name: [
    {
      required: true,
      message: 'Por favor, ingrese un nombre',
      trigger: 'blur',
    },
    {
      min: 3,
      max: 10,
      message: 'La longitud del nombre debe ser entre 3 a 10 caracteres',
      trigger: 'blur',
    },
  ],
  email: [
    {
      required: true,
      message: 'Por favor, ingrese un correo electrónico',
      trigger: 'blur',
    },
    {
      type: 'email',
      message: 'Por favor, ingrese un correo electrónico válido',
      trigger: ['blur', 'change'],
    },
  ],
  topic: [
    {
      required: true,
      message: 'Por favor, seleccione un asunto',
      trigger: 'change',
    },
  ],
  business: [
    {
      required: true,
      message: 'Por favor, ingrese un asunto',
      trigger: 'change',
    },
  ],
  message: [
    {
      required: true,
      message: 'Por favor, ingrese su mensaje',
      trigger: 'blur',
    },
  ],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      sendMessage(ruleForm)
        .then(() => {
          resetForm(formEl)
          Swal.fire({
            title: 'Mensaje enviado',
            text: 'Su mensaje ha sido enviado con éxito, nos pondremos en contacto con usted lo antes posible.',
            icon: 'success',
            confirmButtonText: 'Aceptar',
          })
        })
        .catch(() => {
          Swal.fire({
            title: 'Error',
            text: 'Ha ocurrido un error al enviar su mensaje, por favor intente nuevamente.',
            icon: 'error',
            confirmButtonText: 'Aceptar',
          })
          window.location.reload()
        })
    } else {
      console.log('error submit!', fields)
    }
  })
}

const resetForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
}
</script>
