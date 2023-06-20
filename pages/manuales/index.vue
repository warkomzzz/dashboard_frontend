<template>
  <CardContainer class="w-[80%] mx-auto my-10" >
    <template #main>
      <el-collapse v-model="activeName">
        <div>
          <el-collapse-item title="Manual 1" name="1">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
          </el-collapse-item>
        </div>
        <el-collapse-item title="Manual 2" name="2">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
        </el-collapse-item>
        <el-collapse-item title="Manual 3" name="3">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
        </el-collapse-item>
        <el-collapse-item title="Manual 4" name="4">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium suscipit amet sequi provident officia error dolorum vitae corporis consequatur, nulla quo dolore adipisci voluptas a, est incidunt? Cum, ut saepe?</p>
        </el-collapse-item>
      </el-collapse>
    </template>
  </CardContainer>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
definePageMeta({
  title: 'Manuales',
  description: 'Pagina de Manuales',
  middleware: ['authentication'],
})

const activeName = ref('1')
</script>
