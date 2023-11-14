<script setup lang="ts">
import CardContainer from '../../components/shared/CardContainer.vue';
import InputComponent from '@/components/shared/InputComponent.vue';

definePageMeta({
  middleware: ['authentication'],
});

const form = reactive({
  orderNumber: '',
  title: '',
  assignTo: '',
  status: '',
  priority: '',
});

const tasks = ref<any>([]);


</script>

<template>
  <div class="min-h-[calc(100vh-154px)] h-auto pb-4">
    <CardContainer title="Agregar Orden de Trabajo">
      <template #main>
        <section class="flex gap-4 py-4 border-b-2">
          <InputComponent
            v-model="form.orderNumber"
            placeholder="Numero de Orden"
            class="w-full"
          />
          <InputComponent
            v-model="form.title"
            placeholder="Titulo"
            class="w-full"
          />
          <el-select
            v-model="form.assignTo"
            placeholder="Asignado a"
            class="w-full"
          />
          <el-select
            v-model="form.status"
            placeholder="Estado"
            class="w-full"
          />
          <el-select
            v-model="form.priority"
            placeholder="Prioridad"
            class="w-full"
          />
        </section>
        <section>
          <div v-for="(task, index) in tasks" :key="task">
            <div v-if="task">
              <span>{{ index }}</span>
              <h2
              >
              {{ task.title }}
              </h2>
              <p>
                {{ task.description }}
              </p>
            </div>
          </div>
          <div>
            <span>{{ index }}</span>
            <InputComponent
              v-model="task.title"
              placeholder="Titulo"
              class="w-full"
            />
            <InputComponent
              v-model="task.description"
              placeholder="Descripcion"
              class="w-full"
            />
          </div>
        </section>
      </template>
    </CardContainer>
  </div>
</template>
