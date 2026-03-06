<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'
</script>

<template>
  <section
    class="relative overflow-hidden rounded-3xl px-6 py-12"
    aria-labelledby="cta-heading"
  >
    <div class="mx-auto max-w-[912px] text-center">
      <h2
        id="cta-heading"
        class="cta-title mb-10 font-poppins text-[52px] font-medium leading-[58px]"
      >
        Empieza a ahorrar con energía solar hoy
      </h2>

      <p class="cta-text mx-auto mb-14 max-w-[809px] font-poppins text-2xl font-medium leading-8 text-white">
        Únete a Unergy Vecinos y haz parte de una comunidad que consume energía
        de forma más inteligente y responsable.
      </p>

      <div
        class="flex items-center justify-center gap-14"
        role="group"
        aria-label="Acciones principales"
      >
        <a
          href="#como-funciona"
          class="cta-btn flex h-[90px] items-center justify-center rounded-2xl border border-white px-6 py-5 font-poppins text-xl font-medium transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
        >
          Conoce como funciona la App
        </a>

        <a
          href="#descargar"
          class="cta-btn btn-gradient flex items-center gap-5 rounded-2xl px-6 py-5 font-poppins text-xl font-medium transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
        >
          Descargar aplicación
          <span class="flex items-center rounded-xl bg-white p-2">
            <ArrowUpRight class="h-8 w-8 text-dark" aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
