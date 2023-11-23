import { defineStore } from 'pinia';
import { WorkOrder } from '~~/interfaces/workorder';

export const useWorkOrderStore = defineStore('workorder', () => {
  const workOrders = ref<WorkOrder[]>([]);
  const workOrder = ref<WorkOrder | null>(null);

  return {
    workOrders,
    setWorkOrders(newWorkOrders: WorkOrder[]) {
      workOrders.value = newWorkOrders;
    },
    workOrder,
    setWorkOrder(newWorkOrder: WorkOrder) {
      workOrder.value = newWorkOrder;
    },
  };
});
