<!-- src/components/ScadaDiagramD3.vue -->
<template>
  <CardContainer
    title="DIAGRAMA SCADA | SISTEMA DE ALIMENTACIÓN"
    class="pt-4 mt-4 overflow-x-auto"
  >
    <template #main>
      <div ref="canvas" class="relative">
        <div class="absolute bottom-16 left-24">
          <el-switch
            v-model="isActive1"
            active-color="#13ce66"
            inactive-color="#ff4949"
            active-text="Activo"
            inactive-text="Inactivo"
            class="float-right"
          />
        </div>
        <div class="absolute bottom-48 right-64">
          <el-switch
            v-model="isActive2"
            active-color="#13ce66"
            inactive-color="#ff4949"
            active-text="Activo"
            inactive-text="Inactivo"
            class="float-right"
          />
        </div>
      </div>
    </template>
  </CardContainer>
</template>

<script>
import * as d3 from 'd3';
import CardContainer from '@/components/shared/CardContainer.vue';
import {
  TANK_SVG_BASE64,
  PUMP1_SVG_BASE64,
  PUMP2_SVG_BASE64,
  DIFUSOR_SVG_BASE64,
  SILO_SVG_BASE64,
} from '@/components/iot/widgets/scada/iconComponent/svg';

export default {
  name: 'ScadaDiagramD3',
  components: {
    CardContainer,
  },
  data() {
    return {
      width: 2000,
      height: 500,
      silo: { x: 10, y: 70, width: 200, height: 200 },
      pump1: { x: 142, y: 320, width: 100, height: 100 },
      tank: { x: 430, y: 90, width: 150, height: 150 },
      pump2: { x: 750, y: 170, width: 120, height: 120 },
      diffusor: { x: 980, y: 150, width: 100, height: 100 },
      squares: [],
      squareSize: 10,
      squareSpeed: 2,
      isActive1: true,
      isActive2: true,
      pump1State: true,
      stockValue: 1000,
      stockInterval: null,
      stockChangeRange: [10, 50],
      flowFrequency: 500,
      estimatedTime: '2h 30m',
    };
  },
  mounted() {
    this.createDiagram();
    this.stockInterval = setInterval(this.updateStockValue, 30000);
  },
  beforeUnmount() {
    if (this.stockInterval) {
      clearInterval(this.stockInterval);
    }
  },
  methods: {
    createDiagram() {
      const svg = this.initSvg();

      const pipes = [
        {
          type: 'pipe1',
          color: '#999',
          strokeWidth: 15,
          updateFunc: this.updatePipe1,
        },
        {
          type: 'pipe2',
          color: '#999',
          strokeWidth: 15,
          updateFunc: this.updatePipe2,
        },
        {
          type: 'pipe3',
          color: '#999',
          strokeWidth: 15,
          updateFunc: this.updatePipe3,
        },
        {
          type: 'pipe4',
          color: '#999',
          strokeWidth: 15,
          updateFunc: this.updatePipe4,
        },
      ];

      const pipeObjects = pipes.map((pipe) => this.drawPipe(svg, pipe));

      const lineLength = 200;
      const dashedLine = svg
        .append('path')
        .attr(
          'd',
          `M ${this.silo.x + this.silo.width - 50} ${
            this.silo.y + this.silo.height / 2
          } L ${this.silo.x + this.silo.width + lineLength} ${
            this.silo.y - 20
          }`,
        )
        .attr('stroke', '#fff')
        .attr('stroke-width', 2)
        .attr('fill', 'none')
        .attr('stroke-dasharray', lineLength)
        .attr('stroke-dashoffset', lineLength)
        .transition()
        .duration(2000)
        .attr('stroke-dashoffset', 0);
      const estimatedText = svg
        .append('text')
        .attr("id", "estimatedTimeText")
        .attr('x', this.silo.x + this.silo.width + lineLength -60)
        .attr('y', this.silo.y)
        .attr('font-family', 'Arial, sans-serif')
        .attr('font-size', '12px')
        .attr('fill', '#fff')
        .attr('opacity', 0)
        .text(`Estimado: ${this.estimatedTime}`);

      estimatedText
        .transition()
        .delay(2000) // Hacemos que espere a que la línea termine de animarse
        .duration(1000) // Duración de la animación de aparición del texto
        .attr('opacity', 1);

      this.drawSvgImage(
        svg,
        this.silo,
        SILO_SVG_BASE64,
        [pipeObjects[0]],
        [this.updatePipe1],
      );
      this.drawSvgImage(
        svg,
        this.pump1,
        PUMP1_SVG_BASE64,
        [pipeObjects[0], pipeObjects[1]],
        [this.updatePipe1, this.updatePipe2],
      );
      this.drawSvgImage(
        svg,
        this.tank,
        TANK_SVG_BASE64,
        [pipeObjects[1], pipeObjects[2]],
        [this.updatePipe2, this.updatePipe3],
      );
      this.drawSvgImage(
        svg,
        this.pump2,
        PUMP2_SVG_BASE64,
        [pipeObjects[2], pipeObjects[3]],
        [this.updatePipe3, this.updatePipe4],
      );
      this.drawSvgImage(
        svg,
        this.diffusor,
        DIFUSOR_SVG_BASE64,
        [pipeObjects[3]],
        [this.updatePipe4],
      );
      this.drawStockValue(svg);

      setInterval(() => {
        pipeObjects.forEach((pipe) => {
          this.addFlowSquare(pipe);
        });
      }, this.flowFrequency);
    },
    initSvg() {
      return d3
        .select(this.$refs.canvas)
        .append('svg')
        .attr('width', this.width)
        .attr('height', this.height);
    },
    drawPipe(svg, { type, color, strokeWidth, updateFunc }) {
      const pipe = svg
        .append('path')
        .attr('fill', 'none')
        .attr('stroke', color === '#999' ? '#fefefe' : color)
        .attr('stroke-width', strokeWidth)
        .attr('stroke-linecap', 'round')
        .attr('stroke-linejoin', 'round')
        .attr('pointer-events', 'none');

      updateFunc(pipe);
      this.addFlowSquare(pipe);
      return pipe;
    },
    drawSvgImage(svg, item, href, pipes, updateFuncs) {
      const image = svg
        .append('svg:image')
        .attr('x', item.x)
        .attr('y', item.y)
        .attr('width', item.width)
        .attr('height', item.height)
        .attr('href', href)
        .call(
          d3.drag().on('drag', (event) => {
            item.x = event.x;
            item.y = event.y;
            image.attr('x', item.x).attr('y', item.y);
            updateFuncs.forEach((func, index) => func(pipes[index]));
          }),
        );
      return image;
    },

    addFlowSquare(pipe) {
      const pipePath = pipe.node();
      const length = pipePath.getTotalLength();
      if (d3.active(pipe)) return;

      const square = d3
        .select(this.$refs.canvas)
        .select('svg')
        .append('rect')
        .attr('width', this.squareSize)
        .attr('height', this.squareSize)
        .attr('fill', 'green')
        .attr('x', -this.squareSize + 10)
        .attr('y', -this.squareSize + 10)
        .attr('class', 'flowSquare')
        .transition()
        .duration(5000)
        .ease(d3.easeLinear)
        .attrTween('transform', () => {
          return (t) => {
            const point = pipePath.getPointAtLength(t * length);
            return `translate(${point.x - this.squareSize / 2},${
              point.y - this.squareSize / 2
            })`;
          };
        })
        .on('end', function () {
          d3.select(this).remove();
        });
    },

    drawStockValue(svg) {
      svg
        .append('text')
        .attr("id", "stockText")
        .attr('x', this.silo.x + this.silo.width / 2)
        .attr('y', this.silo.y - 10)
        .attr('text-anchor', 'middle')
        .attr('font-family', 'Arial, Helvetica, sans-serif')
        .attr('font-size', '20px')
        .attr('fill', '#fefefe')
        .text(`Stock: ${this.stockValue} Kg`);
    },

    updateStockValue() {
      this.stockValue -= Math.floor(
        Math.random() * (this.stockChangeRange[1] - this.stockChangeRange[0]) +
          this.stockChangeRange[0],
      );
      if (this.stockValue < 0) this.stockValue = 1000;

      if (this.stockValue <= 950) {
        ElNotification({
          message: 'Verifique el stock del Silo de Alimento',
          type: 'warning',
          title: 'Alerta - Stock Bajo',
        });
      }
      d3.select(this.$refs.canvas)
        .select('#stockText')
        .text(`Stock: ${this.stockValue} Kg`);
    },

    updatePipe1(pipe) {
      const startX = this.silo.x + this.silo.width / 2;
      const startY = this.silo.y + this.silo.width;
      const midX = this.pump1.x + this.pump1.height / 3;
      const midY = this.pump1.y - this.pump1.height / 10;

      const endX = this.pump1.x + this.pump1.width / 2;
      const endY = this.pump1.y + this.pump1.height / 3;

      const d = `
        M ${startX} ${startY}
        L ${startX} ${midY}
        L ${midX} ${midY}
        L ${midX} ${endY}
    `;
      console.log(d);
      pipe.attr('d', d);
    },
    updatePipe2(pipe) {
      const startX = this.pump1.x + this.pump1.width;
      const startY = this.pump1.y + this.pump1.height / 2;

      const endX = this.tank.x + 20;
      const endY = this.tank.y + this.tank.height / 2;

      const d = `
        M ${startX} ${startY}
        L ${endX} ${endY}
    `;
      pipe.attr('d', d);
    },
    updatePipe3(pipe) {
      const startX = this.tank.x + this.pump1.width + 50;
      const startY = this.tank.y + this.tank.height - 48;

      const endX = this.pump2.x;
      const endY = this.pump2.y + this.pump2.height / 2 - 2;

      const d = `
        M ${startX} ${startY}
        L ${endX} ${endY}
    `;
      pipe.attr('d', d);
    },
    updatePipe4(pipe) {
      const startX = this.pump2.x + this.pump2.width;
      const startY = this.pump2.y + this.pump2.height / 2 - 31;

      const midX = this.diffusor.x - this.diffusor.height / 2;
      const midY = this.diffusor.y / 2;

      const endX = this.diffusor.x;
      const endY = this.diffusor.y + this.diffusor.height / 2;

      const d = `
        M ${startX} ${startY}
        L ${midX} ${startY}
        L ${midX} ${endY}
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
