<script setup lang="ts">
</script>

<template>
  <section
    class="map-card overflow-hidden rounded-2xl border-[3.2px] border-accent-yellow bg-white/10 p-8"
    aria-labelledby="map-heading"
  >
    <h2
      id="map-heading"
      class="font-poppins text-[21px] font-semibold text-white"
    >
      Mapa de Generadores
    </h2>
    <p class="mt-1 font-poppins text-[13px] text-white/70">
      Ubicación de proyectos activos
    </p>

    <div class="my-4 h-px w-full bg-white/30" aria-hidden="true" />

    <!-- Map placeholder -->
    <div
      class="relative h-[256px] overflow-hidden rounded-[14px]"
      style="background: linear-gradient(151deg, rgba(89,22,139,0.4) 0%, rgba(28,57,142,0.4) 100%)"
      role="img"
      aria-label="Mapa de ubicación de generadores activos"
    >
      <!-- Map image placeholder -->
      <img
        src="/images/map-generators.svg"
        alt="Mapa de generadores"
        class="absolute inset-0 h-full w-full object-cover opacity-80"
        loading="lazy"
      />

      <!-- Map pins -->
      <div
        class="absolute left-[25%] top-[33%] h-4 w-4 rounded-full bg-accent-yellow shadow-[0_10px_15px_rgba(240,177,0,0.5),0_4px_6px_rgba(240,177,0,0.5)]"
        aria-hidden="true"
      />
      <div
        class="absolute left-[63%] top-[50%] h-4 w-4 rounded-full bg-purple-light shadow-[0_10px_15px_rgba(173,70,255,0.5),0_4px_6px_rgba(173,70,255,0.5)]"
        aria-hidden="true"
      />
      <div
        class="absolute left-[50%] top-[60%] h-4 w-4 rounded-full bg-purple shadow-[0_10px_15px_rgba(173,70,255,0.5),0_4px_6px_rgba(173,70,255,0.5)]"
        aria-hidden="true"
      />
    </div>

    <!-- Stats row -->
    <div class="mt-6 grid grid-cols-2 gap-4">
      <div class="rounded-[10px] bg-white/5 px-4 pt-4 pb-6">
        <p class="font-inter text-xs text-white/60">Generadores Activos</p>
        <p class="mt-1 font-inter text-2xl font-semibold text-white">8</p>
      </div>
      <div class="rounded-[10px] bg-white/5 px-4 pt-4 pb-6">
        <p class="font-inter text-xs text-white/60">Cobertura</p>
        <p class="mt-1 font-inter text-2xl font-semibold text-white">95%</p>
      </div>
    </div>
  </section>
</template>
