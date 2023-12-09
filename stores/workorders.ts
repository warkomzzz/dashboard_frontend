import { defineStore } from 'pinia';
import type { WorkOrder } from '~~/interfaces/workorder';

export const useWorkOrderStore = defineStore('workorder', () => {
  const workOrders = ref<WorkOrder[]>([]);
  const workOrder = ref<WorkOrder>();

  return {
    workOrders,
    workOrder,
    setWorkOrders(newWorkOrders: WorkOrder[]) {
      workOrders.value = newWorkOrders;

    },
    setWorkOrder(newWorkOrder: WorkOrder) {
      workOrder.value = newWorkOrder;
    }
  };
});
