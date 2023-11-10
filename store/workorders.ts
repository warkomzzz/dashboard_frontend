import { defineStore } from 'pinia';
import { WorkOrder } from '~~/interfaces/workorder';

export const useWorkOrderStore = defineStore('workorder', () => {
  const workOrders = ref<WorkOrder[]>([]);

  return {
    workOrders,

    setWorkOrder(newWorkOrder: WorkOrder[]) {
      workOrders.value = newWorkOrder;
    },
  };
});
