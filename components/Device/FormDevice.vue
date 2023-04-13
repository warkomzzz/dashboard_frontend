<template>
  <Card title="Agregar Dispositivo">
    <div class="flex flex-wrap gap-2 mt-4">
      <div class="w-1/4">
        <label>Clientes</label>
        <n-select
          :options="clients"
          placeholder="Seleccione la empresa"
          label-field="name"
          value-field="name"
          @update:value="loadPlants"
        />
      </div>
      <div class="w-1/4">
        <label>Plantas</label>
        <n-select
          :options="plants"
          placeholder="Seleccione la planta"
          label-field="name"
          value-field="name"
          @update:value="handlePlants"
        />
      </div>
      <div class="w-1/4">
        <label for="" class="text-gray-700 font-medium text-sm"
          >Nombre de Dispositivo</label
        >
        <BaseInput
          v-model="newDevice.name"
          size="small"
          placeholder="Nombre de dispositivo"
        />
      </div>
      <div class="w-1/4">
        <label for="" class="text-gray-700 font-medium text-sm"
          >Id de Dipositivo</label
        >
        <BaseInput
          v-model="newDevice.dId"
          size=""
          placeholder="Id de dispositivo"
        />
      </div>
      <div class="w-1/4">
        <label>Templates</label>
        <n-select
          :options="templates"
          placeholder="Seleccione el template"
          label-field="name"
          value-field="name"
          @update:value="handleTemplates"
        />
      </div>
    </div>
  </Card>
</template>
