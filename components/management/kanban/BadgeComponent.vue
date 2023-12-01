<script setup lang="ts">
interface Props {
  color: string;
}
const props = defineProps<Props>();

const badgeColor_one = computed(() => {
  switch (props.color) {
    case "yellow":
      return "bg-yellow-100 text-yellow-800";
    case "red":
      return "bg-red-100 text-red-800";
    case "green":
      return "bg-green-100 text-green-800";
    case "blue":
      return "bg-blue-100 text-blue-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
});

const badgeColor_two = computed(() => {
  switch (props.color) {
    case "yellow":
      return "bg-yellow-400";
    case "red":
      return "bg-red-400";
    case "green":
      return "bg-green-400";
    case "blue":
      return "bg-blue-400";
    default:
      return "bg-gray-400";
  }
});

</script>

<template>
  <div
    class="px-3 h-6 rounded-full text-xs font-semibold flex items-center"
    :class="badgeColor_one"
  >
    <span class="w-2 h-2 rounded-full mr-1" :class="badgeColor_two">

    </span>
    <span>
      <slot></slot>
    </span>
  </div>
</template>
