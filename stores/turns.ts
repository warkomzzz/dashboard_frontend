import { defineStore } from 'pinia';

export const useTurnsStore = defineStore('turns', () => {
  const turns = ref<string>('todos'); // Valor inicial predeterminado

  return {
    turns,

    // Acción para actualizar el turno
    setTurn(turn: string) {
      //console.log('Turno actualizado:', turn); // Depuración
      turns.value = turn
    },
  };
});
