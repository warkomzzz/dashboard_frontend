const config = {
  BASE_URL: useRuntimeConfig().public.BASE_URL,
  BASE_URL_API: useRuntimeConfig().public.BASE_URL_API,
  URL_STREAM: useRuntimeConfig().public.URL_STREAM,
  MQTT_PREFIX: useRuntimeConfig().public.MQTT_PREFIX,
  MQTT_PORT: useRuntimeConfig().public.MQTT_PORT,
  MQTT_HOST: useRuntimeConfig().public.MQTT_HOST,
};

export default config;
