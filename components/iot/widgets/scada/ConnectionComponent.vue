<template>
  <canvas ref="connectionCanvas" width="500" height="500"></canvas>
</template>

<script>
import { fabric } from 'fabric';

export default {
  props: ['start', 'end'], // Posiciones de inicio y final de los componentes conectados
  data() {
    return {
      canvas: null,
      line: null
    };
  },
  mounted() {
    this.canvas = new fabric.Canvas(this.$refs.connectionCanvas);
    this.line = new fabric.Line([this.start.x, this.start.y, this.end.x, this.end.y], {
      fill: 'green',
      stroke: 'green',
      strokeWidth: 5
    });
    this.canvas.add(this.line);
  },
  watch: {
    start(newStart, oldStart) {
      this.updateConnection();
    },
    end(newEnd, oldEnd) {
      this.updateConnection();
    }
  },
  methods: {
    updateConnection() {
      this.line.set({ 'x1': this.start.x, 'y1': this.start.y, 'x2': this.end.x, 'y2': this.end.y });
      this.canvas.renderAll();
    }
  }
};
</script>
