<template>
  <header class="h-16 items-center relative w-full z-10">
    <div class="flex flex-col h-full justify-center mx-auto px-4 py-3 relative">
      <div
        class="flex items-center justify-between pl-1 relative w-full sm:ml-0 sm:pr-2"
      >
        <div class="flex left-0 relative w-3/4">
          <div class="flex group h-full items-center relative w-12 lg:hidden">
            <button
              class="middle none center flex items-center justify-center rounded-lg p-3 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              data-ripple-dark="true"
              data-popover-target="notifications-menu"
              @click="toggle"
            >
              <font-awesome-icon
                icon="fas fa-bars"
                class="text-lg leading-none w-9"
              ></font-awesome-icon>
            </button>
          </div>
          <div
            class="flex items-center lg:justify-between justify-end mt-2 w-3/4"
          >
            <img
              class="hidden lg:inline-block rounded-lg"
              src="https://res.cloudinary.com/dwnzoup02/image/upload/c_thumb,h_56,w_230/v1677087397/assets_project/logo_skgykf.jpg"
              alt=""
            />
            <div class="">
              <h3>INGELSA DATA I3</h3>
            </div>
          </div>
        </div>
        <div class="hidden gap-1 justify-end items-center lg:flex">
          <div class="relative h-10 w-72 min-w-[200px]">
            <select
              data-te-select-init
              class="peer h-full w-full rounded-[7px] border border-blue-gray-200 border-t-transparent bg-transparent px-3 py-2.5 font-sans text-sm font-normal text-blue-gray-700 outline outline-0 transition-all placeholder-shown:border placeholder-shown:border-blue-gray-200 placeholder-shown:border-t-blue-gray-200 empty:!bg-red-500 focus:border-2 focus:border-pink-500 focus:border-t-transparent focus:outline-0 disabled:border-0 disabled:bg-blue-gray-50"
            >
              <option class="" value="brazil">Brazil</option>
              <option value="bucharest">Bucharest</option>
              <option value="london">London</option>
              <option value="washington">Washington</option>
            </select>
            <label
              class="before:content[' '] after:content[' '] pointer-events-none absolute left-0 -top-1.5 flex h-full w-full select-none text-[11px] font-normal leading-tight text-blue-gray-400 transition-all before:pointer-events-none before:mt-[6.5px] before:mr-1 before:box-border before:block before:h-1.5 before:w-2.5 before:rounded-tl-md before:border-t before:border-l before:border-blue-gray-200 before:transition-all after:pointer-events-none after:mt-[6.5px] after:ml-1 after:box-border after:block after:h-1.5 after:w-2.5 after:flex-grow after:rounded-tr-md after:border-t after:border-r after:border-blue-gray-200 after:transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[3.75] peer-placeholder-shown:text-blue-gray-500 peer-placeholder-shown:before:border-transparent peer-placeholder-shown:after:border-transparent peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-pink-500 peer-focus:before:border-t-2 peer-focus:before:border-l-2 peer-focus:before:border-pink-500 peer-focus:after:border-t-2 peer-focus:after:border-r-2 peer-focus:after:border-pink-500 peer-disabled:text-transparent peer-disabled:before:border-transparent peer-disabled:after:border-transparent peer-disabled:peer-placeholder-shown:text-blue-gray-500"
            >
              Select a City
            </label>
          </div>
          <button
            class="rounded-lg bg-gradient-to-tr from-pink-600 to-pink-400 py-2 px-4 font-sans text-xs font-bold uppercase text-white shadow-md shadow-pink-500/20 transition-all hover:shadow-lg hover:shadow-pink-500/40 active:opacity-[0.85] disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none lg:inline-block"
            type="button"
          >
            <span>Cerrar Sesión</span>
          </button>
          <div>
            <button
              class="middle none center flex items-center justify-center rounded-lg p-3 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
              data-ripple-dark="true"
              data-popover-target="notifications-menu"
              @click="showNotifications = !showNotifications"
            >
              <font-awesome-icon
                icon="fas fa-bell "
                class="text-lg w-9 leading-none"
              />
            </button>
            <ul
              v-if="showNotifications"
              role="menu"
              data-popover="notifications-menu "
              data-popover-placement="bottom"
              class="absolute z-10 flex min-w-[180px] flex-col gap-2 -right-0 overflow-auto rounded-md border border-blue-gray-50 bg-white p-3 font-sans text-sm font-normal text-blue-gray-500 shadow-lg shadow-blue-gray-500/10 focus:outline-none"
            >
              <div
                role="menuitem"
                class="flex w-full select-none items-center gap-4 rounded-md px-3 py-2 pr-8 pl-2 text-start leading-tight outline-none transition-all hover:bg-blue-gray-50 hover:bg-opacity-80 hover:text-blue-gray-900 focus:bg-blue-gray-50 focus:bg-opacity-80 focus:text-blue-gray-900 active:bg-blue-gray-50 active:bg-opacity-80 active:text-blue-gray-900"
              >
                <img
                  alt="candice wu"
                  src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&amp;ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&amp;auto=format&amp;fit=crop&amp;w=1480&amp;q=80"
                  class="relative inline-block h-12 w-12 !rounded-full object-cover object-center"
                />
                <div class="flex flex-col gap-1">
                  <p
                    class="block font-sans text-sm font-normal leading-normal text-gray-700 antialiased"
                  >
                    <span class="font-medium text-blue-gray-900">Wu</span> send
                    you a message
                  </p>
                  <p
                    class="flex items-center gap-1 font-sans text-xs font-light text-gray-600 antialiased"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke-width="1.5"
                      stroke="currentColor"
                      aria-hidden="true"
                      class="h-3 w-3"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                      ></path>
                    </svg>
                    13 minutes ago
                  </p>
                </div>
              </div>
            </ul>
          </div>
        </div>
        <button
          class="middle none center lg:hidden items-center justify-center rounded-lg p-3 font-sans text-xs font-bold uppercase text-pink-500 transition-all hover:bg-pink-500/10 active:bg-pink-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none flex"
          @click="shownavbar = !shownavbar"
        >
          <font-awesome-icon
            icon="fas fa-ellipsis-vertical "
            class="text-lg w-9 leading-none hidden lg:inline"
          />
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'TopNavigation',
  inject: ['toggle'],
  data () {
    return {
      showNotifications: false,
      shownavbar: false
    }
  }
}
</script>
