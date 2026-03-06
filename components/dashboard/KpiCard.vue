<script setup lang="ts">
import type { Component } from 'vue'

const props = defineProps<{
  icon: Component
  label: string
  value: string
}>()
</script>

<template>
  <article
    class="kpi-card flex flex-col items-center gap-5 rounded-[14px] border-[2.4px] border-accent-yellow bg-white/20 px-[22px] pt-[22px] pb-[2px]"
    :aria-label="`${label}: ${value}`"
  >
    <!-- Icon + Label -->
    <div class="flex flex-col items-center gap-1">
      <div class="flex h-12 w-12 items-center justify-center">
        <component :is="icon" class="h-8 w-8 text-white" aria-hidden="true" />
      </div>
      <p class="font-poppins text-[15px] font-medium text-white text-center">
        {{ label }}
      </p>
    </div>

    <!-- Value pill -->
    <div
      class="flex w-[213px] flex-1 items-center justify-center rounded-[10px] py-4"
      style="background: linear-gradient(159deg, #9985ff 5%, #7b61ff 107%)"
    >
      <p class="font-poppins text-[38px] font-medium leading-[57px] tracking-tight text-white">
        {{ value }}
      </p>
    </div>
  </article>
</template>
