import { defineStore } from 'pinia';
import type { Client } from '~~/interfaces/client';

export const useClientStore = defineStore('client', () => {
  const client = ref<Client>();

  return {
    client,
    setClient(newClient: Client) {
      client.value = newClient;
    },
  };
});
