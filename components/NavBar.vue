<script setup lang="ts">
import { IconUserCircle } from '@tabler/icons-vue';
import { Sunny, Moon, ArrowDown } from '@element-plus/icons-vue';
import Swal from 'sweetalert2';
import NotificationList from '@/components/shared/notification/NotificationList.vue';
import MenuIcon from '@/components/assets/icons/MenuIcon.vue';
const theme = useDark();
const { user } = useAuth();
const menu = ref(false);

const width = ref(window.innerWidth);
const height = ref(window.innerHeight);

const updateDimensions = () => {
  width.value = window.innerWidth;
  height.value = window.innerHeight;
};

watchEffect(() => {
  if (width.value > 1024) {
    menu.value = false;
  }
});

watch(menu, (value) => {
  if (value) {
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
});

onMounted(() => window.addEventListener('resize', updateDimensions));
onUnmounted(() => window.removeEventListener('resize', updateDimensions));

const logout = () => {
  Swal.fire({
    title: '¿Estás seguro?',
    text: 'Cerrarás sesión',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Si, cerrar sesión',
    cancelButtonText: 'No, cancelar',
  }).then((result) => {
    if (result.isConfirmed) {
      localStorage.clear();
      window.location.href = '/';
    }
  });
};
</script>

<template>
  <header
    class="bg-darkContent h-auto p-2 px-10 border-b-[1px] border-b-white flex justify-between items-center"
  >
    <img
      src="@/static/img/logo_ingelsa_negro_Mesa_de_trabajo_1_copia_2_pgrppw.svg"
      alt="app-logo"
      class="w-48 h-20 cursor-pointer rounded-md"
      @click="$router.push('/')"
    />
    <h1 class="text-xl text-white font-extrabold text-center lg:flex hidden">
      INGELSA DATA I3 V2.1
    </h1>
    <input
      id="menu"
      v-model="menu"
      hidden
      type="checkbox"
      class="peer hidden"
    />
    <label
      for="menu"
      class="relative z-50 lg:hidden peer-checked:[&>div>.first]:hidden peer-checked:[&>div>.last]:block"
    >
      <MenuIcon />
    </label>
    <nav
      class="absolute top-0 left-0 right-0 z-40 min-h-screen py-24 hidden flex-col items-center peer-checked:flex peer-checked:overflow-y-hidden lg:flex lg:flex-row lg:gap-2 lg:static lg:bg-inherit lg:py-0 lg:min-h-0 bg-slate-800/50 backdrop-blur-lg lg:backdrop-blur-0"
    >
      <el-dropdown v-if="width > 1024" class="mr-4">
        <span class="el-dropdown-link flex items-center text-slate-300">
          <IconUserCircle class="mr-2" />
          {{ user.userData.name }}
          <el-icon class="el-icon--right">
            <arrow-down />
          </el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="$router.push('/usuario')"
              >Datos Personales</el-dropdown-item
            >
            <el-dropdown-item @click="logout()">Cerrar Sesión</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <el-switch
        v-if="width > 1024"
        v-model:model-value="theme"
        :active-icon="Moon"
        border-color="white"
        size="large"
        :inactive-icon="Sunny"
        inline-prompt
        style="--el-switch-on-color: #000; --el-switch-off-color: none"
      />

      <!--    <NotificationList color-icon="text-white" :width="width" /> -->

      <span
        class="w-full rounded-lg static lg:hidden text-slate-300 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        @click="$router.push('/usuario')"
        >Datos Personales</span
      >
      <span
        class="w-full rounded-lg static lg:hidden text-slate-300 p-2 text-center cursor-pointer transition-all hover:bg-slate-500/10 active:bg-slate-500/30 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
        @click="logout()"
        >Cerrar Sesión</span
      >
      <el-switch
        v-if="width < 1024"
        v-model:model-value="theme"
        :active-icon="Moon"
        border-color="white"
        size="large"
        :inactive-icon="Sunny"
        inline-prompt
        style="--el-switch-on-color: #000; --el-switch-off-color: none"
      />
    </nav>
  </header>
</template>
