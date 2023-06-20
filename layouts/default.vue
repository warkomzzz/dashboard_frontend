<script setup lang="ts">
import 'element-plus/theme-chalk/dark/css-vars.css'
import  { IconLogout } from '@tabler/icons-vue'
import { Sunny, Moon } from '@element-plus/icons-vue'
import es from 'element-plus/dist/locale/es.mjs'
import Swal from 'sweetalert2';

const theme = useDark()

const logout = () => {
  Swal.fire({
    title: '¿Estás seguro?',
    text: 'Cerrarás sesión',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Si, cerrar sesión',
    cancelButtonText: 'No, cancelar',
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.clear()
      window.location.href = '/'
    }
  })
}


</script>

<template>
  <el-config-provider :locale="es">
    <div class="h-screen flex flex-col justify-between bg-white dark:bg-darkContent">

      <header class="bg-darkContent h-auto p-2 px-10">
        <div class="flex justify-between items-center">
          <a href="/">
            <img
              src="@/static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
              alt="app-logo"
              class="w-48 rounded-md h-20"
            />
          </a>
          <h3
            class="text-xl dark:text-white text-white font-extrabold text-center"
          >
            INGELSA DATA I3 V2.1
          </h3>
          <div class="flex items-center gap-3">
            <el-switch
              v-model:model-value="theme"
              :active-icon="Moon"
              border-color="white"
              size="large"
              :inactive-icon="Sunny"
              inline-prompt
              style="--el-switch-on-color: #000; --el-switch-off-color: none"
            />
            <NotificationList color-icon="text-white"/>
            <BaseButton
              class="p-2 flex items-center justify-center"
              @click="logout()"
            >
              <template #name>
                <IconLogout size="25"/>
                <p class="text-xs">Cerrar sesión</p>
              </template>
            </BaseButton>
          </div>
        </div>

      </header>
      <slot/>
      <footer class="from-blue-800 h-auto w-full">
        <hr class="mb-4 border-b-1 border-blueGray-200"/>
        <h3 class="pb-4 text-[#64748b] text-center">Copyright © 2023 Ingelsa Chile 2023</h3>
      </footer>
    </div>
  </el-config-provider>
</template>
