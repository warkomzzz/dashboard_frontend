<!-- src/components/ScadaDiagramD3.vue -->
<template>
  <div ref="canvas"></div>
</template>

<script>
import * as d3 from 'd3';

export default {
  data() {
    return {
      width: 800,
      height: 600,
      tank: { x: 100, y: 100, width: 100, height: 200 },
      valve: { cx: 300, cy: 200, r: 50 },
      squares: [],
      squareSize: 10, // puedes ajustar el tamaño
      squareSpeed: 2,
      isActive: false,
    };
  },
  mounted() {
    this.createDiagram();
  },
  methods: {
    createDiagram() {
      const svg = d3
        .select(this.$refs.canvas)
        .append('svg')
        .attr('width', this.width)
        .attr('height', this.height);

      // Colocamos el pipe
      const pipe = svg
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', '#999')
        .attr('stroke-width', '15') // Puedes ajustar el ancho según prefieras.
        .attr('stroke-linecap', 'round')
        .attr('stroke-linejoin', 'round')
        .attr('d', '')
        .attr('pointer-events', 'none'); // Para que no interfiera con el drag
      this.updatePipe(pipe);

      // Tanque
      const tank = svg
        .append('rect')
        .attr('x', this.tank.x)
        .attr('y', this.tank.y)
        .attr('width', this.tank.width)
        .attr('height', this.tank.height)
        .attr('fill', 'blue')
        .call(
          d3.drag().on('drag', (event) => {
            this.tank.x = event.x;
            this.tank.y = event.y;
            tank.attr('x', this.tank.x).attr('y', this.tank.y);
            this.updatePipe(pipe);
          }),
        );

      // Electrovalvula
      const valve = svg
        .append('circle')
        .attr('cx', this.valve.cx)
        .attr('cy', this.valve.cy)
        .attr('r', this.valve.r)
        .attr('fill', 'red')
        .call(
          d3.drag().on('drag', (event) => {
            this.valve.cx = event.x;
            this.valve.cy = event.y;
            valve.attr('cx', this.valve.cx).attr('cy', this.valve.cy);
            this.updatePipe(pipe);
          }),
        );
      // Creamos un evento de click para la válvula
      valve.on('click', () => {
        this.isActive = !this.isActive
        this.pipeAnimation()
      }
        );

      // TODO: Añadir un evento de click para que al tocar la válvula se active la animación del pipe
    },

    // Al tocar la valvula que el pipe tenga una animacion de agua
    pipeAnimation() {
      // Desactivamos el evento de click para que no se pueda volver a activar
      const svg = d3.select(this.$refs.canvas).select('svg');
      const pipe = svg.select('path');
      const tank = svg.select('rect');
      const valve = svg.select('circle');

      const startX = this.tank.x + this.tank.width;
      const startY = this.tank.y + this.tank.height / 2;

      const endX = this.valve.cx - this.valve.r;
      const endY = this.valve.cy;

      const midX = (startX + endX) / 2; // La línea irá directamente en horizontal desde el tanque
      const midY = endY; // Y luego bajará verticalmente hacia la válvula

      const d = `
        M ${startX} ${startY}
        L ${midX} ${startY}
        L ${midX} ${midY}
        L ${endX} ${endY}
    `;

      pipe
        .attr('d', d)
        .attr('stroke-dasharray', 0)
        .attr('stroke-dashoffset', 0)
        .transition()
        .duration(1000)
        .ease(d3.easeLinear)
        .attr('stroke-dasharray', 10)
        .attr('stroke-dashoffset', 10)
        .transition()
        .duration(1000)
        .ease(d3.easeLinear)
        .attr('stroke-dasharray', 0)
        .attr('stroke-dashoffset', 0)
        .on('end', () => {
          this.pipeAnimation();
        });
      if (!this.isActive) {
        pipe.on('click', pipe.interrupt());
      }

    },

    updatePipe(pipe) {
      const startX = this.tank.x + this.tank.width;
      const startY = this.tank.y + this.tank.height / 2;

      const endX = this.valve.cx - this.valve.r;
      const endY = this.valve.cy;

      const midX = (startX + endX) / 2; // La línea irá directamente en horizontal desde el tanque
      const midY = endY; // Y luego bajará verticalmente hacia la válvula

      const d = `
        M ${startX} ${startY}
        L ${midX} ${startY}
        L ${midX} ${midY}
        L ${endX} ${endY}
    `;

      pipe.attr('d', d);
    },
  },
};
</script>

<style scoped>
.flowSquare {
  opacity: 0.5;
}
</style>
