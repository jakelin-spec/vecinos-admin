<script setup lang="ts">
const projects = [
  { name: 'Sun Factory', value: '3223 kwh', color: 'bg-accent-yellow' },
  { name: 'El sol', value: '3223 kwh', color: 'bg-purple-light' },
  { name: 'Techo', value: '3223 kwh', color: 'bg-purple' },
]
</script>

<template>
  <section
    class="energy-card rounded-2xl border-[3.2px] border-accent-yellow bg-white/10 p-8"
    aria-labelledby="energy-dist-heading"
  >
    <h2
      id="energy-dist-heading"
      class="font-poppins text-[21px] font-semibold text-white"
    >
      Distribución de energía
    </h2>
    <p class="mt-1 font-poppins text-[13px] text-white/70">
      Total disponible por proyectos
    </p>

    <div class="my-4 h-px w-full bg-white/30" aria-hidden="true" />

    <!-- Bar chart -->
    <div
      class="flex h-[192px] items-end justify-center gap-8"
      role="img"
      aria-label="Gráfico de barras: Sun Factory 140px, El sol 120px"
    >
      <div class="flex w-20 flex-col items-center">
        <div
          class="bar-1 h-[140px] w-20 rounded-t-full border-8 border-b-0 border-accent-yellow"
        />
      </div>
      <div class="flex w-20 flex-col items-center">
        <div
          class="bar-2 h-[120px] w-20 rounded-t-full border-8 border-b-0 border-purple-light"
        />
      </div>
    </div>

    <!-- Legend -->
    <div class="mt-6 space-y-4">
      <div
        v-for="project in projects"
        :key="project.name"
        class="flex items-center justify-between"
      >
        <div class="flex items-center gap-3">
          <span :class="project.color" class="h-5 w-5 rounded-full" aria-hidden="true" />
          <span class="font-poppins text-[15px] font-medium text-white">
            {{ project.name }}
          </span>
        </div>
        <span class="font-poppins text-[15px] font-medium text-white">
          {{ project.value }}
        </span>
      </div>

      <!-- Disponible row -->
      <div class="flex items-center justify-between border-t border-white/20 pt-2">
        <div class="flex items-center gap-3">
          <span class="h-5 w-5 rounded-full bg-[#d9d9d9]" aria-hidden="true" />
          <span class="font-poppins text-[15px] font-medium text-white">Disponible</span>
        </div>
        <span class="font-poppins text-[15px] font-medium text-accent-yellow">
          3223 kwh
        </span>
      </div>
    </div>
  </section>
</template>
