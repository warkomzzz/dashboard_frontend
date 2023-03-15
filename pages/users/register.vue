<template>
  <div class="w-full flex justify-center">
    <Card class="w-4/5" title="Registrar Usuario">
      <template #main>
        <form class="flex gap-5 flex-wrap justify-center items-center" action="" @submit.prevent>
          <BaseInput label="Nombre" placeholder="Ingrese el nombre de usuario" class="w-2/5 min-w-[140px]"/>
          <BaseInput input-type="email" label="Email" placeholder="Ingrese el nombre de usuario" class="w-2/5 min-w-[140px]"/>
          <BaseSelect @selected="selectPlant()" label="Compañia" :data="useClientsStore().clients" class="w-2/5 min-w-[140px]"/>
          <BaseSelect label="Planta" :data="useDevicesStore().devices" class="w-2/5 min-w-[140px]"/>
          <BaseInput input-type="password" label="Contraseña" placeholder="Ingrese una contraseña" class="w-2/5 min-w-[140px]"/>
          <BaseInput input-type="password" label="Confirmar contraseña" placeholder="Ingrese nuevamente la contraseña" class="w-2/5 min-w-[140px]"/>
        </form>
      </template>
    </Card>

  </div>
</template>

<script setup>
import { useDevicesStore } from '~~/store/devices'
import { useClientsStore } from '~~/store/clients'

definePageMeta({
  title: 'Registrar Usuario',
  description: 'Registrar Usuario page',
  middleware: ['authentication']
})

const plants = ref([])

const selectPlant = (item) => {
  plants.value = item.plants
}

</script>
