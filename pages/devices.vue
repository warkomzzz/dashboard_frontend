<template>
  <div>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4 mb-4"
    >
      <h1>Agregar Dispositivos</h1>
      <div class="flex flex-wrap gap-2 mt-4">
        <div class="w-1/4">
          <label for="">Empresa</label>
          <select
            class="w-full rounded-md py-3 px-2 border-gray-300 border shadow-sm text-gray-500"
          >
            <option>Empresa 1</option>
            <option>Empresa 2</option>
            <option>Empresa 3</option>
          </select>
        </div>
        <div class="w-1/4">
          <label for="">Empresa</label>
          <select
            class="w-full rounded-md py-3 px-2 border-gray-300 border shadow-sm text-gray-500"
          >
            <option>Empresa 1</option>
            <option>Empresa 2</option>
            <option>Empresa 3</option>
          </select>
        </div>
        <div class="w-1/4">
          <label for="">Empresa</label>
          <select
            class="w-full rounded-md py-3 px-2 border-gray-300 border shadow-sm text-gray-500"
          >
            <option>Empresa 1</option>
            <option>Empresa 2</option>
            <option>Empresa 3</option>
          </select>
        </div>
        <div class="w-1/4">
          <label for="">Empresa</label>
          <select
            class="w-full rounded-md py-3 px-2 border-gray-300 border shadow-sm text-gray-500"
          >
            <option>Empresa 1</option>
            <option>Empresa 2</option>
            <option>Empresa 3</option>
          </select>
        </div>
        <div class="w-1/4">
          <label for="">Empresa</label>
          <select
            class="w-full rounded-md py-3 px-2 border-gray-300 border shadow-sm text-gray-500"
          >
            <option>Empresa 1</option>
            <option>Empresa 2</option>
            <option>Empresa 3</option>
          </select>
        </div>
      </div>
      <div class="flex justify-end">
        <button
          class="bg-yellow-600 text-xs font-bold uppercase text-white rounded-md w-auto px-4 py-3 hover:shadow-lg hover:shadow-orange-300 cursor-pointer"
        >
          Agregar
        </button>
      </div>
    </section>
    <section
      class="relative flex flex-col min-w-0 break-words bg-white shadow-xl dark:bg-slate-850 dark:shadow-dark-xl rounded-2xl bg-clip-border p-4"
    >
      <h1>Lista de dispositivos</h1>
      <table
        class="items-center w-full mb-0 align-top border-gray-200 text-slate-500 mt-4"
      >
        <thead class="align-bottom">
          <tr>
            <th
              class="px-6 py-3 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Author
            </th>
            <th
              class="px-6 py-3 pl-2 font-bold text-left uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Function
            </th>
            <th
              class="px-6 py-3 font-bold text-center uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Status
            </th>
            <th
              class="px-6 py-3 font-bold text-center uppercase align-middle bg-transparent border-b border-gray-200 shadow-none text-xs border-b-solid tracking-none whitespace-nowrap text-slate-400 opacity-70"
            >
              Employed
            </th>
            <th
              class="px-6 py-3 font-semibold capitalize align-middle bg-transparent border-b border-gray-200 border-solid shadow-none tracking-none whitespace-nowrap text-slate-400 opacity-70"
            ></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <div class="flex px-2 py-1">
                <div>
                </div>
                <div class="flex flex-col justify-center">
                  <h6 class="mb-0 leading-normal text-sm">John Michael</h6>
                  <p class="mb-0 leading-tight text-xs text-slate-400">
                    john@creative-tim.com
                  </p>
                </div>
              </div>
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <p class="mb-0 font-semibold leading-tight text-xs">Manager</p>
              <p class="mb-0 leading-tight text-xs text-slate-400">
                Organization
              </p>
            </td>
            <td
              class="p-2 leading-normal text-center align-middle bg-transparent border-b text-sm whitespace-nowrap shadow-transparent"
            >
              <span
                class="bg-gradient-to-tl from-emerald-500 to-teal-400 px-3.6 text-xs rounded-1.8 py-2.2 inline-block whitespace-nowrap text-center align-baseline font-bold uppercase leading-none text-white"
                >Online</span
              >
            </td>
            <td
              class="p-2 text-center align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <span class="font-semibold leading-tight text-xs text-slate-400"
                >23/04/18</span
              >
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <a
                href="javascript:;"
                class="font-semibold leading-tight text-xs text-slate-400"
              >
                Edit
              </a>
            </td>
          </tr>
          <tr>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <div class="flex px-2 py-1">
                <div>
                </div>
                <div class="flex flex-col justify-center">
                  <h6 class="mb-0 leading-normal text-sm">Alexa Liras</h6>
                  <p class="mb-0 leading-tight text-xs text-slate-400">
                    alexa@creative-tim.com
                  </p>
                </div>
              </div>
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <p class="mb-0 font-semibold leading-tight text-xs">
                Programator
              </p>
              <p class="mb-0 leading-tight text-xs text-slate-400">Developer</p>
            </td>
            <td
              class="p-2 leading-normal text-center align-middle bg-transparent border-b text-sm whitespace-nowrap shadow-transparent"
            >
              <span
                class="bg-gradient-to-tl from-slate-600 to-slate-300 px-3.6 text-xs rounded-1.8 py-2.2 inline-block whitespace-nowrap text-center align-baseline font-bold uppercase leading-none text-white"
                >Offline</span
              >
            </td>
            <td
              class="p-2 text-center align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <span class="font-semibold leading-tight text-xs text-slate-400"
                >11/01/19</span
              >
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <a
                href="javascript:;"
                class="font-semibold leading-tight text-xs text-slate-400"
              >
                Edit
              </a>
            </td>
          </tr>
          <tr>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <div class="flex px-2 py-1">
                <div>
                </div>
                <div class="flex flex-col justify-center">
                  <h6 class="mb-0 leading-normal text-sm">Laurent Perrier</h6>
                  <p class="mb-0 leading-tight text-xs text-slate-400">
                    laurent@creative-tim.com
                  </p>
                </div>
              </div>
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <p class="mb-0 font-semibold leading-tight text-xs">Executive</p>
              <p class="mb-0 leading-tight text-xs text-slate-400">Projects</p>
            </td>
            <td
              class="p-2 leading-normal text-center align-middle bg-transparent border-b text-sm whitespace-nowrap shadow-transparent"
            >
              <span
                class="bg-gradient-to-tl from-emerald-500 to-teal-400 px-3.6 text-xs rounded-1.8 py-2.2 inline-block whitespace-nowrap text-center align-baseline font-bold uppercase leading-none text-white"
                >Online</span
              >
            </td>
            <td
              class="p-2 text-center align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <span class="font-semibold leading-tight text-xs text-slate-400"
                >19/09/17</span
              >
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b whitespace-nowrap shadow-transparent"
            >
              <a
                href="javascript:;"
                class="font-semibold leading-tight text-xs text-slate-400"
              >
                Edit
              </a>
            </td>
          </tr>
          <tr>
            <td
              class="p-2 align-middle bg-transparent border-b-0 whitespace-nowrap shadow-transparent"
            >
              <div class="flex px-2 py-1">
                <div>
                </div>
                <div class="flex flex-col justify-center">
                  <h6 class="mb-0 leading-normal text-sm">Miriam Eric</h6>
                  <p class="mb-0 leading-tight text-xs text-slate-400">
                    miriam@creative-tim.com
                  </p>
                </div>
              </div>
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b-0 whitespace-nowrap shadow-transparent"
            >
              <p class="mb-0 font-semibold leading-tight text-xs">Programtor</p>
              <p class="mb-0 leading-tight text-xs text-slate-400">Developer</p>
            </td>
            <td
              class="p-2 leading-normal text-center align-middle bg-transparent border-b-0 text-sm whitespace-nowrap shadow-transparent"
            >
              <span
                class="bg-gradient-to-tl from-emerald-500 to-teal-400 px-3.6 text-xs rounded-1.8 py-2.2 inline-block whitespace-nowrap text-center align-baseline font-bold uppercase leading-none text-white"
                >Online</span
              >
            </td>
            <td
              class="p-2 text-center align-middle bg-transparent border-b-0 whitespace-nowrap shadow-transparent"
            >
              <span class="font-semibold leading-tight text-xs text-slate-400"
                >14/09/20</span
              >
            </td>
            <td
              class="p-2 align-middle bg-transparent border-b-0 whitespace-nowrap shadow-transparent"
            >
              <a
                href="javascript:;"
                class="font-semibold leading-tight text-xs text-slate-400"
              >
                Edit
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>
