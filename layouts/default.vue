<script setup lang="ts">
import  { IconLogout } from '@tabler/icons-vue'
import es from 'element-plus/dist/locale/es.mjs'

</script>

<template>
  <el-config-provider :locale="es">
    <div class="h-screen flex flex-col justify-between bg-white">

      <header class="bg-[#041e42] h-auto p-2">
        <div class="flex justify-between items-center">
          <img
            src="@/static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
            alt="app-logo"
            class="w-48 rounded-md h-20"
          />
          <h3
            class="text-xl dark:text-white text-white font-extrabold text-center"
          >
            INGELSA DATA I3 V2.1
          </h3>
          <div class="flex items-center">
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
