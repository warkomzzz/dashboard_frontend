<p align="center">
  <a href="https://i3.ingelsa-chile.cl/" target="blank"><img src="https://res.cloudinary.com/dwnzoup02/image/upload/v1715111679/assets_project/logo_ingelsa_sdzoir.webp" width="400" alt="Ingelsa Logo" /></a>
</p>

## Descripción

Este proyecto es una aplicacion web IoT para la visualización de datos en tiempo real de sensores de temperatura, humedad y presión atmosférica. La aplicación web se conecta a un servidor MQTT para recibir los datos de los sensores y mostrarlos en gráficos y visualizaciones 3D.

## Tecnologías utilizadas

- [Nuxt.js](https://nuxt.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Socket.io](https://socket.io/)
- [NuxtUI](https://ui.nuxt.com/)
- [TanStack](https://tanstack.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Echarts](https://echarts.apache.org/en/index.html)
- [Three.js](https://threejs.org/)

## Instalación

Clona el repositorio y ejecuta el siguiente comando para instalar las dependencias:

```bash
# yarn
yarn install

# npm
npm install

# pnpm
pnpm install
```

## Configuración

Crea un archivo `.env` en la raiz del proyecto y agrega las siguientes variables de entorno:

```bash
# API URL
NUXT_PUBLIC_BASE_URL_API=
NUXT_PUBLIC_BASE_URL_SOCKET=
NUXT_PUBLIC_APP_PORT=

# MQTT
NUXT_PUBLIC_MQTT_HOST=
NUXT_PUBLIC_MQTT_PORT=
NUXT_PUBLIC_MQTT_PREFIX=
```

Nota: Inicializar el servidor Backend de la aplicación antes de iniciar el servidor de desarrollo de la aplicación Frontend para que la aplicación pueda conectarse al servidor de Backend.

- [Backend](https://github.com/Ingelsa-Chile/Ingelsa-Backend-Nest)

## Servidor de desarrollo

Inicia el servidor de desarrollo:

```bash
npm run dev
```

## Producción

Genera una versión de producción:

```bash
npm run build
```

Inicia el servidor de producción:

```bash
npm run preview
```

## Hosting

La aplicación se encuentra alojada en Netlify. El despliegue se realiza de forma automática al hacer un push a la rama `main`.

- [Netlify](https://www.netlify.com/)
