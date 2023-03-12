<template>
  <div v-if="pending">Loading ...</div>
  <div v-else>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
    >
      <h1>Lista de dispositivos</h1>
      <div class="flex justify-end">
        <button
          class="bg-yellow-600 text-xs font-bold uppercase text-white rounded-md w-auto px-4 py-3 hover:shadow-lg hover:shadow-orange-300 cursor-pointer"
        >
          Agregar
        </button>
      </div>
      <table
        class="items-center w-full mb-0 align-top border-gray-200 text-slate-500 mt-4"
      >
        <thead class="align-bottom">
          <tr>
            <th
              class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Nombre
            </th>
            <th
              class="px-6 py-3 pl-2 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Dirección
            </th>
            <th
              class="px-6 py-3 font-bold text-center uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Telefono
            </th>
            <th
              class="px-6 py-3 font-semibold capitalize align-middle bg-transparent border-b border-gray-200 border-solid shadow-none tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Accion
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(client, index) in clients" :key="index">
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <div class="flex px-2 py-1">
                  <h6 class="mb-0 leading-normal text-sm">{{ client.name }}</h6>
              </div>
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <p class="mb-0 font-semibold leading-tight text-xs">{{ client.address }}</p>
            </td>
            <td
              class="p-2 leading-normal text-center align-middle bg-transparent border-b text-sm whitespace-nowrap shadow-transparent"
            >
              <span
                class="bg-gradient-to-tl from-emerald-500 to-teal-400 px-3.6 text-xs rounded-1.8 py-2.2 inline-block whitespace-nowrap text-center align-baseline font-bold uppercase leading-none text-white"
                >{{ client.cellphone }}</span
              >
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent text-center"
            >
              <button
                class="bg-gradient-to-tr from-cyan-600 to-blue-600"
              >
                <font-awesome-icon icon="fas fa-edit" />
              </button>
              <button
                class="bg-red-600 text-xs font-bold uppercase text-white rounded-md w-auto px-4 py-3 hover:shadow-lg hover:shadow-red-300 cursor-pointer"
              >
                <font-awesome-icon icon="fas fa-trash" class="text-white"/>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      {{ clients }}
    </section>
  </div>
</template>

<script setup>
const { data, pending, error } = await useFetch(() => 'http://localhost:3001/api/v1/clients')
const clients = data
console.log(error)

</script>
