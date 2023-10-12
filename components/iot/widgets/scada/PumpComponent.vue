<template>
  <canvas ref="canvas" width="200" height="400"></canvas>
</template>

<script>
import { fabric } from 'fabric';

export default {
  props: ['level'],
  data() {
    return {
      canvas: null,
      tank: null
    };
  },
  mounted() {
    this.canvas = new fabric.Canvas(this.$refs.canvas);
    // Aquí, podrías cargar un SVG o simplemente usar formas de Fabric.js
    this.tank = new fabric.Circle({
      left: 10,
      top: 10,
      fill: 'gray',
      width: 180,
      height: 380
    });
    this.canvas.add(this.tank);
    this.updateLevel();
  },
  watch: {
    level() {
      this.updateLevel();
    }
  },
  methods: {
    updateLevel() {
      // Actualizar la representación gráfica del nivel del tanque aquí
    }
  }
};
</script>
