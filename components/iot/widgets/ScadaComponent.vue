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
        <div class="absolute bottom-44 right-[280px]">
          <el-switch
            v-model="isActive2"
            active-color="#13ce66"
            inactive-color="#ff4949"
            active-text="Activo"
            inactive-text="Inactivo"
            class="float-right"
          />
        </div>
        <div class="absolute bottom-8 right-[445px]">
          <el-switch
            v-model="isActive3"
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

<script setup lang="ts">
import * as d3 from 'd3';
import CardContainer from '@/components/shared/CardContainer.vue';
import {
  TANK_SVG_BASE64,
  PUMP1_SVG_BASE64,
  PUMP2_SVG_BASE64,
  DIFUSOR_SVG_BASE64,
  SILO_SVG_BASE64,
  SOURCE_SVG_BASE64,
} from '@/components/iot/widgets/scada/iconComponent/svg';

const width = ref(1100);
const height = ref(500);
const silo = ref({ x: 10, y: 70, width: 200, height: 200 });
const pump1 = ref({ x: 142, y: 320, width: 100, height: 100 });
const tank = ref({ x: 430, y: 120, width: 175, height: 175 });
const pump2 = ref({ x: 750, y: 217, width: 100, height: 100 });
const diffusor = ref({ x: 980, y: 150, width: 100, height: 100 });
const source = ref({ x: 550, y: 310, width: 150, height: 150 });
const squares = ref([]);
const squareSize = ref(10);
const squareSpeed = ref(2);
const isActive1 = ref(true);
const isActive2 = ref(true);
const isActive3 = ref(true);
const pump1State = ref(true);
const stockValue = ref(1000);
const stockInterval = ref(null);
const stockChangeRange = ref([10, 50]);
const flowFrequency = ref(500);
const estimatedTime = ref('2h 30m');
const canvas = ref(null);

const tooltip = ref(null);

onMounted(() => {
  createDiagram();
  stockInterval.value = setInterval(updateStockValue, 30000);
});
onUnmounted(() => {
  if (stockInterval.value) {
    clearInterval(stockInterval.value);
  }
});

const createDiagram = () => {
  const svg = initSvg();

  const pipes = [
    {
      type: 'pipe1',
      color: '#999',
      strokeWidth: 15,
      updateFunc: updatePipe1,
    },
    {
      type: 'pipe2',
      color: '#999',
      strokeWidth: 15,
      updateFunc: updatePipe2,
    },
    {
      type: 'pipe3',
      color: '#999',
      strokeWidth: 15,
      updateFunc: updatePipe3,
    },
    {
      type: 'pipe4',
      color: '#999',
      strokeWidth: 15,
      updateFunc: updatePipe4,
    },
    {
      type: 'pipe5',
      color: '#999',
      strokeWidth: 15,
      updateFunc: updatePipe5,
    },
  ];
  const pipeObjects = pipes.map((pipe) => drawPipe(svg, pipe));

  const lineLength = 200;
  const dashedLine = svg
    .append('path')
    .attr(
      'd',
      `M ${silo.value.x + silo.value.width - 50} ${
        silo.value.y + silo.value.height / 2
      } L ${silo.value.x + silo.value.width + lineLength} ${silo.value.y - 20}`,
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
    .attr('id', 'estimatedTimeText')
    .attr('x', silo.value.x + silo.value.width + lineLength - 60)
    .attr('y', silo.value.y)
    .attr('font-family', 'Arial, sans-serif')
    .attr('font-size', '12px')
    .attr('fill', '#fff')
    .attr('opacity', 0)
    .text(`Estimado: ${estimatedTime.value}`);

  estimatedText
    .transition()
    .delay(2000) // Hacemos que espere a que la línea termine de animarse
    .duration(1000) // Duración de la animación de aparición del texto
    .attr('opacity', 1);

  drawSvgImage(
    svg,
    silo.value,
    SILO_SVG_BASE64,
    [pipeObjects[0]],
    [updatePipe1],
  );
  drawSvgImage(
    svg,
    pump1.value,
    PUMP1_SVG_BASE64,
    [pipeObjects[0], pipeObjects[1]],
    [updatePipe1, updatePipe2],
  );
  drawSvgImage(
    svg,
    tank.value,
    TANK_SVG_BASE64,
    [pipeObjects[1], pipeObjects[2]],
    [updatePipe2, updatePipe3],
  );
  drawSvgImage(
    svg,
    pump2.value,
    PUMP1_SVG_BASE64,
    [pipeObjects[2], pipeObjects[3]],
    [updatePipe3, updatePipe4],
  );
  drawSvgImage(
    svg,
    diffusor.value,
    DIFUSOR_SVG_BASE64,
    [pipeObjects[3]],
    [updatePipe4],
  );
  drawSvgImage(svg, source.value, SOURCE_SVG_BASE64, [], []);
  tooltip.value = d3
    .select(canvas.value)
    .append('div')
    .style('position', 'absolute')
    .style('visibility', 'hidden')
    .text("I'm a circle!");
  drawStockValue(svg);

  setInterval(() => {
    pipeObjects.forEach((pipe) => {
      addFlowSquare(pipe);
    });
  }, flowFrequency.value);
};
const initSvg = () => {
  return d3
    .select(canvas.value)
    .append('svg')
    .attr('width', width.value)
    .attr('height', height.value);
};
const drawPipe = (svg, { type, color, strokeWidth, updateFunc }) => {
  const pipe = svg
    .append('path')
    .attr('fill', 'none')
    .attr('stroke', color === '#999' ? '#fefefe' : color)
    .attr('stroke-width', strokeWidth)
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round')
    .attr('pointer-events', 'none');

  updateFunc(pipe);
  addFlowSquare(pipe);
  return pipe;
};

const drawSvgImage = (svg, item, href, pipes, updateFuncs) => {
  const image = svg
    .append('svg:image')
    .attr('x', item.x)
    .attr('y', item.y)
    .attr('width', item.width)
    .attr('height', item.height)
    .attr('href', href)
    .on('mouseover', function (event) {
      // tooltip without d3
      document.getElementById('tooltip').style.visibility = 'visible';
      document.getElementById('tooltip').style.top = event.pageY + 'px';
      document.getElementById('tooltip').style.left = event.pageX + 'px';
      document.getElementById('tooltip').innerHTML = "I'm a circle!";
    })
    .on('mousemove', function (event) {
      // tooltip without d3
      document.getElementById('tooltip').style.top = event.pageY - 200 + 'px';
      document.getElementById('tooltip').style.left = event.pageX - 200 + 'px';
    })
    .on('mouseout', function (event) {
      // tooltip without d3
      document.getElementById('tooltip').style.visibility = 'hidden';
    });
  return image;
};

const addFlowSquare = (pipe) => {
  const pipePath = pipe.node();
  const length = pipePath.getTotalLength();
  if (d3.active(pipe)) return;

  const square = d3
    .select(canvas.value)
    .select('svg')
    .append('rect')
    .attr('width', squareSize.value)
    .attr('height', squareSize.value)
    .attr('fill', 'green')
    .attr('x', -squareSize.value + 10)
    .attr('y', -squareSize.value + 10)
    .attr('class', 'flowSquare')
    .transition()
    .duration(5000)
    .ease(d3.easeLinear)
    .attrTween('transform', () => {
      return (t) => {
        const point = pipePath.getPointAtLength(t * length);
        return `translate(${point.x - squareSize.value / 2},${
          point.y - squareSize.value / 2
        })`;
      };
    })
    .on('end', function () {
      d3.select(this).remove();
    });
};

const drawStockValue = (svg) => {
  svg
    .append('text')
    .attr('id', 'stockText')
    .attr('x', silo.value.x + silo.value.width / 2)
    .attr('y', silo.value.y - 10)
    .attr('text-anchor', 'middle')
    .attr('font-family', 'Arial, Helvetica, sans-serif')
    .attr('font-size', '20px')
    .attr('fill', '#fefefe')
    .text(`Stock: ${stockValue.value} Kg`);
};

const updateStockValue = () => {
  stockValue.value -= Math.floor(
    Math.random() * (stockChangeRange.value[1] - stockChangeRange.value[0]) +
      stockChangeRange.value[0],
  );
  if (stockValue.value < 0) stockValue.value = 1000;

  if (stockValue.value <= 950) {
    ElNotification({
      message: 'Verifique el stock del Silo de Alimento',
      type: 'warning',
      title: 'Alerta - Stock Bajo',
    });
  }
  d3.select(canvas.value)
    .select('#stockText')
    .text(`Stock: ${stockValue.value} Kg`);
};

const updatePipe1 = (pipe) => {
  const startX = silo.value.x + silo.value.width / 2;
  const startY = silo.value.y + silo.value.width;
  const midX = pump1.value.x + pump1.value.height / 3;
  const midY = pump1.value.y - pump1.value.height / 10;

  const endX = pump1.value.x + pump1.value.width / 2;
  const endY = pump1.value.y + pump1.value.height / 3;

  const d = `
        M ${startX} ${startY}
        L ${startX} ${midY}
        L ${midX} ${midY}
        L ${midX} ${endY}
    `;
  pipe.attr('d', d);
};
const updatePipe2 = (pipe) => {
  const startX = pump1.value.x + pump1.value.width;
  const startY = pump1.value.y + pump1.value.height / 2;

  const endX = tank.value.x + 65;
  const endY = tank.value.y + tank.value.height / 2;

  const d = `
        M ${startX} ${startY}
        L ${endX} ${endY}
    `;
  pipe.attr('d', d);
};
const updatePipe3 = (pipe) => {
  const startX = tank.value.x + pump1.value.width + 10;
  const startY = tank.value.y + tank.value.height - 30;

  const endX = pump2.value.x;
  const endY = pump2.value.y + pump2.value.height / 2 - 2;

  const d = `
        M ${startX} ${startY}
        L ${endX} ${endY}
    `;
  pipe.attr('d', d);
};
const updatePipe4 = (pipe) => {
  const startX = pump2.value.x + pump2.value.width;
  const startY = pump2.value.y + pump2.value.height / 2;

  const midX = diffusor.value.x - diffusor.value.height / 2;
  const midY = diffusor.value.y / 2;

  const endX = diffusor.value.x + 10;
  const endY = diffusor.value.y + diffusor.value.height - 25;

  const d = `
        M ${startX} ${startY}
        L ${midX} ${startY}
        L ${midX} ${endY}
        L ${endX} ${endY}
    `;

  pipe.attr('d', d);
};
const updatePipe5 = (pipe) => {
  const startX = tank.value.x + tank.value.width / 2;
  const startY = tank.value.y + tank.value.height - 2;

  const endX = source.value.x + source.value.width / 3;
  const endY = source.value.y + source.value.height / 2;

  const d = `
        M ${startX} ${startY}
        L ${startX} ${endY}
        L ${endX} ${endY}
    `;

  pipe.attr('d', d);
};
</script>

<style scoped>
.flowSquare {
  opacity: 0.5;
}

.tooltip {
  position: absolute;
  text-align: center;
  padding: 8px;
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 4px;
  pointer-events: none;
  opacity: 0.9;
  transition: opacity 0.2s;
}
</style>
