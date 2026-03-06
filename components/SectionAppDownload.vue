<script setup lang="ts">
</script>

<template>
  <section
    id="descargar"
    class="relative overflow-hidden rounded-3xl px-6 py-24"
    aria-labelledby="app-download-heading"
  >
    <div class="mx-auto max-w-[912px] text-center">
      <p class="app-subtitle mb-10 font-poppins text-2xl font-medium leading-8 text-white">
        Descarga Unergy Vecinos y gestiona tu energía, tu ahorro y tu impacto
        desde un solo lugar.
      </p>

      <h2
        id="app-download-heading"
        class="app-title mx-auto font-poppins text-[52px] font-medium leading-[58px]"
      >
        Todo lo que necesitas para
        <span class="text-gradient">conectarte a una comunidad</span>
        solar está en tu celular.
      </h2>

      <div
        class="mt-14 flex items-center justify-center gap-[73px]"
        role="group"
        aria-label="Descargar la app"
      >
        <a
          href="#"
          class="store-badge inline-block overflow-hidden rounded-lg border border-[#a6a6a6] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
          aria-label="Descargar en App Store"
        >
          <img
            src="/images/app-store-badge.svg"
            alt="Disponible en App Store"
            class="h-[57px] w-[171px]"
            width="171"
            height="57"
            loading="lazy"
          />
        </a>
        <a
          href="#"
          class="store-badge inline-block overflow-hidden rounded-lg border border-[#a6a6a6] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
          aria-label="Descargar en Google Play"
        >
          <img
            src="/images/google-play-badge.svg"
            alt="Disponible en Google Play"
            class="h-[57px] w-[171px]"
            width="171"
            height="57"
            loading="lazy"
          />
        </a>
      </div>
    </div>
  </section>
</template>
