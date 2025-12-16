<p align="center">
  <a href="https://i3.ingelsa-chile.cl/" target="blank"><img src="https://res.cloudinary.com/dwnzoup02/image/upload/v1715111679/assets_project/logo_ingelsa_sdzoir.webp" width="400" alt="Ingelsa Logo" /></a>
</p>

## Que es este proyecto
Plataforma web (SPA) construida con Nuxt 3 y Tailwind para monitorear y operar dispositivos IoT. Incluye paneles en vivo, flujo de notificaciones, gestion de activos/OT, visualizaciones con ECharts/D3/Three.js y widgets configurables. Todo el trafico se autentica contra el backend de Ingelsa y usa sockets y MQTT para tiempo real.

## Arquitectura en breve
- Nuxt 3 sin SSR (`ssr: false`) con [Nuxt UI](https://ui.nuxt.com/), Tailwind y TypeScript.
- Autenticacion local via `@sidebase/nuxt-auth` apuntando a `${NUXT_PUBLIC_BASE_URL_API}/auth` (login en `/login`). Los datos de sesion exponen permisos, planta, credenciales MQTT y logo del cliente.
- Estado y datos: Pinia para estado compartido (`stores/*`), `@tanstack/vue-query` para cache/rehidratacion de peticiones (`plugins/vue-query.ts`), composables en `composables/*` que llaman al backend via `$fetch` usando `config.BASE_URL_API`.
- Tiempo real: Socket.IO cliente en `composables/useSocket.ts` contra `NUXT_PUBLIC_BASE_URL` para sdata, logs de procesos, stream y notificaciones. MQTT WSS en `layouts/iot.vue` que usa host/port configurados y credenciales de la planta (`mqttUser`/`mqttPassword`) entregadas por el backend; se reencaminan mensajes via un event bus con `mitt` (`utils/eventBus.ts`).
- Capas y vistas: paginas en `pages/` (IoT, OT, gestion de activos, demos, stream, ML, etc.), widgets IoT en `components/iot/widgets`, plantillas y dispositivos en `composables/useDevice.ts` + `stores/devices.ts`, configuraciones base en `nuxt.config.ts` y `app.config.ts`.

## Requisitos previos
- Node.js 18+.
- Acceso al backend de Ingelsa (Nest API con autenticacion local y websocket en el mismo host). Repo de referencia: https://github.com/warkomzzz/dashboard_backend
- Broker MQTT accesible por WSS.

## Configuracion de entorno
1) Copia `.env.template` a `.env` y completa las variables.
2) Variables clave (todas son publicas para el cliente):
   - `NUXT_PUBLIC_BASE_URL_API`: URL base de la API REST (incluyendo `/api`). Ej: `http://localhost:3001/api`.
   - `NUXT_PUBLIC_BASE_URL`: URL base del backend para Socket.IO (sin `/api`). Ej: `http://localhost:3001`.
   - `NUXT_PUBLIC_APP_PORT`: puerto del dev server (opcional, usa 3000 por defecto).
   - `NUXT_PUBLIC_MQTT_HOST`: host del broker MQTT accesible via WSS.
   - `NUXT_PUBLIC_MQTT_PORT`: puerto WSS del broker (ej: 8083 o 443).
   - `NUXT_PUBLIC_MQTT_PREFIX`: prefijo/protocolo si tu broker lo requiere (ej: `wss://`).
3) Asegura que el backend exponga CORS y Socket.IO para el origen donde serviras el front y que entregue en el payload de login las credenciales MQTT (`mqttUser`/`mqttPassword`) por planta.
4) Para pruebas locales puedes usar el `.env` de ejemplo incluido:
```
NUXT_PUBLIC_BASE_URL_API=http://localhost:3001/api
NUXT_PUBLIC_BASE_URL=http://localhost:3001
NUXT_PUBLIC_APP_PORT=3000
NUXT_PUBLIC_MQTT_HOST=
NUXT_PUBLIC_MQTT_PORT=
NUXT_PUBLIC_MQTT_PREFIX=
```

## Instalacion y desarrollo
```bash
npm install    # o pnpm install / yarn install
npm run dev    # levanta el cliente en modo SPA
```
Asegurate de que el backend ya este corriendo antes de abrir la UI para evitar errores de autenticacion o de sockets.

## Comandos utiles
- `npm run dev`: desarrollo con HMR.
- `npm run lint` / `npm run format`: estandar de linting (@antfu/eslint-config).
- `npm run build`: build de produccion (genera `.output`).
- `npm run start`: sirve el build (`nitro start`, usa las mismas vars de entorno).
- `npm run preview`: servidor de preview local del build.
- `npm run generate`: genera sitio estatico en `dist` (util si quieres servirlo en CDN/Netlify siempre que tengas backend accesible via HTTP/S y WSS).

## Despliegue a produccion y conexion con el backend
1) Define las variables de entorno anteriores en tu plataforma (servidor, contenedor o CI/CD) con los valores del backend productivo y del broker MQTT productivo (wss).
2) Construye y sirve el front:
   - Opcion Node/Nitro: `npm run build` y luego `npm run start` (sirve `.output/server`). Ideal si quieres mantener rutas protegidas via middleware y proxy a sockets en el mismo host.
   - Opcion estatico/CDN (Netlify/Vercel sin funciones): `npm run generate` y publica el directorio `dist`. Debes exponer el backend y sockets con CORS/WSS abiertos al dominio publico del front.
3) Backend y sockets:
   - API debe estar disponible en `NUXT_PUBLIC_BASE_URL_API` y responder `/auth/login` para el flujo `@sidebase/nuxt-auth`.
   - Socket.IO debe estar habilitado en `NUXT_PUBLIC_BASE_URL` (ruta por defecto `/socket.io`). Revisa que TLS/WSS esten configurados si usas HTTPS.
   - Broker MQTT debe aceptar conexiones WSS en `NUXT_PUBLIC_MQTT_HOST:NUXT_PUBLIC_MQTT_PORT`. Las credenciales que entrega el backend en el login (`client.plants[].mqttUser` y `mqttPassword`) son las usadas en `layouts/iot.vue` para suscribirse a `${plantId}/+/+/indicator` y publicar comandos.
4) Verifica la llegada de tiempo real: al iniciar sesion se abre Socket.IO (`composables/useSocket.ts`) y MQTT (`layouts/iot.vue`); los widgets reciben datos a traves del event bus `utils/eventBus.ts`.

## Estructura resumida del codigo
- `pages/`: vistas principales (IoT dashboards, reportes, OT, gestion de activos, demos, stream, login).
- `components/`: UI compartida y widgets IoT (charts, indicadores, switches, video, KPI, SCADA).
- `composables/`: hooks para dispositivos (`useDevice.ts`), sockets (`useSocket.ts`), archivos, tareas, notificaciones, datos, etc. Todos usan `$fetch` contra `config.BASE_URL_API` con el token de `useAuth`.
- `stores/`: estados Pinia (dispositivos, activos, clientes, tareas, permisos, tema, etc.).
- `layouts/`: shells para auth, app general y `iot.vue` que inicializa MQTT y sockets.
- `utils/`: config de runtime (`utils/config.ts`), event bus (`utils/eventBus.ts`), helpers varios.

## Notas operativas
- Siempre inicia sesion en `/login`; el middleware `auth` protege las paginas y valida permisos (`middleware/*`).
- Si usas dominios separados para API y front, habilita CORS y WSS en backend y broker para el dominio del front.
- En produccion, usa HTTPS/WSS para evitar bloqueos del navegador y protege las variables en tu plataforma de despliegue.
