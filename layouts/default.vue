<script setup lang="ts">
</script>

<template>
  <div class="relative min-h-screen overflow-hidden">
    <!-- Background glow effects -->
    <div
      class="glow-purple pointer-events-none fixed -left-64 top-[400px] h-[600px] w-[500px] opacity-40"
      aria-hidden="true"
    />
    <div
      class="glow-purple pointer-events-none fixed -right-64 top-[200px] h-[700px] w-[600px] opacity-30"
      aria-hidden="true"
    />
    <div
      class="glow-purple pointer-events-none fixed -left-32 top-[2500px] h-[600px] w-[700px] opacity-30"
      aria-hidden="true"
    />
    <div
      class="glow-purple pointer-events-none fixed right-0 top-[3000px] h-[600px] w-[500px] opacity-25"
      aria-hidden="true"
    />
    <div
      class="glow-purple pointer-events-none fixed -left-32 top-[5000px] h-[500px] w-[500px] opacity-30"
      aria-hidden="true"
    />
    <div
      class="glow-purple pointer-events-none fixed right-0 top-[4800px] h-[600px] w-[500px] opacity-25"
      aria-hidden="true"
    />
    <div
      class="glow-purple pointer-events-none fixed -left-32 top-[6500px] h-[500px] w-[500px] opacity-30"
      aria-hidden="true"
    />
    <div
      class="glow-purple pointer-events-none fixed right-0 top-[6200px] h-[600px] w-[500px] opacity-25"
      aria-hidden="true"
    />

    <slot />
  </div>
</template>
