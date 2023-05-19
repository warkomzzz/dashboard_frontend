<template>
  <div>
    <Card class="mb-4" title="Documentación">
      <template #main>
        En el apartado de documentación se encuentra la informacion de los manuales, documentos, planos y respaldos.
      </template>
    </Card>
        <div class="overflow-hidden h-[500px] rounded-md flex-1 justify-center">
          <iframe :src="useUsersStore().me?.docUrl" scrolling="yes" height="640" class="relative -top-44 w-full"></iframe>
        </div>
  </div>
</template>

<script setup>
import { useUsersStore } from '~~/store/users'
</script>
