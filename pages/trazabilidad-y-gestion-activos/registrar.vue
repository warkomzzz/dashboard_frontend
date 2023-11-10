<script setup lang="ts">
import { IconCameraPlus } from '@tabler/icons-vue';

definePageMeta({
  middleware: ['authentication'],
});

const enable = ref<boolean>(false);
</script>

<template>
  <div class="flex">
    <section class="p-4 border-r-2">
      <!--Cambiar o agregar Foto de activo -->
      <div class="relative">
        <!-- image of no photo -->
        <img src="https://via.placeholder.com/150" alt="No photo" />
        <button class="rounded-full border-2 p-2 absolute bottom-0 right-0">
          <IconCameraPlus />
        </button>
      </div>
      <span>Fuera de servicio: {{ enable ? 'No' : 'Si' }}</span>
      <div class="flex items-center gap-4">

        <span class="text-center block">Habilitado</span>
        <el-switch v-model="enable"/>
      </div>
    </section>
    <section class="flex-1">
      <div>
        <el-select>
          <el-option label="Seleccionar" value="0" />
          <el-option label="Opcion 1" value="1" />
          <el-option label="Opcion 2" value="2" />
        </el-select>
        <div class="flex">
          <el-input placeholder="Nombre" />
          <el-input placeholder="Numero de serie" />
        </div>
        <div class="flex">
          <el-input placeholder="Fabricante" />
          <el-input placeholder="Modelo" />
        </div>
        <div class="flex">
          <el-input placeholder="Numero Serial" />
          <el-input placeholder="Año" />
        </div>
        <div class="flex">
          <el-input placeholder="Ubicacion" />
          <el-input placeholder="Estado" />
        </div>
      </div>
    </section>
  </div>
</template>
