<!-- src/components/ScadaDiagramD3.vue -->
<template>
  <div ref="canvas">
    <p>Hola</p>
    <svg :width="width" :height="height">
      <Pipe :path-data="pipeData" :stroke-width="15" color="#999" />
      <Tank :position="tank" color="blue" @drag-start="updateTankPosition" />
      <Valve
        :position="valve"
        color="red"
        @drag-start="updateValvePosition"
        @toggle="toggleValve"
      />
    </svg>
  </div>
</template>

<script>
import * as d3 from 'd3';
import Tank from './TankComponent.vue';
import Valve from './PumpComponent.vue';
import Pipe from './ConnectionComponent.vue';

export default {
  components: {
    Tank,
    Valve,
    Pipe,
  },
  data() {
    return {
      width: 800,
      height: 600,
      tank: { x: 100, y: 100, width: 100, height: 200 },
      valve: { cx: 300, cy: 200, r: 50 },
      isActive: false,
    };
  },
  computed: {
    pipeData() {
      const startX = this.tank.x + this.tank.width;
      const startY = this.tank.y + this.tank.height / 2;

      const endX = this.valve.cx - this.valve.r;
      const endY = this.valve.cy;

      const midX = (startX + endX) / 2;
      const midY = endY;

      return `
        M ${startX} ${startY}
        L ${midX} ${startY}
        L ${midX} ${midY}
        L ${endX} ${endY}
      `;
    },
  },
  methods: {
    toggleValve() {
      this.isActive = !this.isActive;
      if (this.isActive) {
        this.animatePipe();
      } else {
        d3.select(this.$refs.canvas).selectAll('path').interrupt();
      }
    },
    animatePipe() {
      const pipe = d3.select(this.$refs.canvas).select('path');
      pipe
        .transition()
        .duration(1000)
        .ease(d3.easeLinear)
        .attr('stroke-dasharray', '10')
        .attr('stroke-dashoffset', '10')
        .transition()
        .duration(1000)
        .ease(d3.easeLinear)
        .attr('stroke-dasharray', '0')
        .attr('stroke-dashoffset', '0')
        .on('end', () => {
          if (this.isActive) {
            this.animatePipe();
          }
        });
    },
  },
};
</script>

<style scoped>
/* Si necesitas estilos, los puedes agregar aquí */
</style>
