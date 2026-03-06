<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

const impactCards = [
  { value: '193 Viviendas', label: 'Con energía limpia', bg: 'bg-[rgba(251,253,243,0.8)]' },
  { value: '49.876 kWh', label: 'Energía solar generada', bg: 'bg-[rgba(248,247,255,0.8)]' },
  { value: '8,98 ton Co2', label: 'Evitadas', bg: 'bg-[rgba(245,250,255,0.8)]' },
  { value: '255 árboles', label: 'Equivalente', bg: 'bg-[rgba(244,252,248,0.8)]' },
]
</script>

<template>
  <section
    class="relative mx-auto mt-12 overflow-hidden rounded-3xl"
    style="background: linear-gradient(90deg, #141429, #141429)"
    aria-label="Sección principal"
  >
    <div class="relative z-10 mx-auto max-w-[1617px] px-12 pb-20 pt-32">
      <!-- Logo -->
      <div class="mb-16">
        <img
          src="/images/logo-unergy.svg"
          alt="Unergy Vecinos"
          class="h-[43px] w-[229px]"
          width="229"
          height="43"
        />
      </div>

      <div class="flex items-start justify-between gap-16">
        <!-- Left content -->
        <div class="max-w-[615px]">
          <h1
            class="hero-title font-poppins text-[57px] font-medium leading-[63px]"
          >
            Ahorra en tu factura conectándote a una comunidad solar cercana.
          </h1>

          <p
            class="hero-description mt-10 font-poppins text-xl leading-relaxed tracking-tight text-white"
          >
            Unergy Vecinos es una app que te permite consumir energía solar de
            uGranjas locales, sin instalar paneles, pagando menos y entendiendo
            exactamente cómo usas tu energía.
          </p>

          <a
            href="#como-funciona"
            class="hero-cta btn-gradient mt-12 inline-flex items-center gap-5 rounded-2xl px-6 py-5 font-poppins text-xl font-medium transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card"
            aria-label="Ver cómo ser parte de una comunidad solar"
          >
            Como ser parte
            <span class="flex items-center rounded-xl bg-white p-2">
              <ArrowUpRight class="h-8 w-8 text-dark" aria-hidden="true" />
            </span>
          </a>
        </div>

        <!-- Right content: Dashboard image -->
        <div class="relative flex-shrink-0">
          <!-- Purple gradient arc behind dashboard -->
          <div
            class="absolute -top-16 right-0 h-[1086px] w-[722px] rounded-t-full"
            style="background: linear-gradient(89deg, #9985ff 2%, #af9fff 90%)"
            aria-hidden="true"
          />

          <!-- Dashboard placeholder -->
          <div
            class="relative z-10 h-[654px] w-[626px] overflow-hidden rounded-3xl bg-gray-800"
          >
            <img
              src="/images/dashboard-preview.svg"
              alt="Vista previa del dashboard de Unergy Vecinos"
              class="h-full w-full object-cover"
              loading="eager"
            />
          </div>

          <!-- Impact card overlay -->
          <div
            class="hero-impact-card absolute -right-8 bottom-4 z-20 rounded-xl bg-white/40 p-3 shadow-sm backdrop-blur-sm"
          >
            <div class="mb-3 flex items-center justify-between">
              <span class="font-inter text-sm font-medium text-white"
                >Impacto de la comunidad</span
              >
              <span class="font-inter text-xs text-white">por mes</span>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div
                v-for="card in impactCards"
                :key="card.value"
                :class="card.bg"
                class="rounded-xl px-5 py-3"
              >
                <p class="font-inter text-sm font-semibold text-[#1c1c28]">
                  {{ card.value }}
                </p>
                <p class="font-inter text-[9px] text-[#5f6473]">
                  {{ card.label }}
                </p>
              </div>
            </div>
          </div>

          <!-- Community card overlay -->
          <div
            class="absolute bottom-12 left-0 z-20 rounded-2xl border border-[#e7e9f0]/50 bg-white/20 p-4 backdrop-blur-sm"
          >
            <div
              class="mb-3 h-[114px] w-[272px] overflow-hidden rounded-xl"
              style="background: linear-gradient(157deg, rgba(123,97,255,0.2), rgba(255,208,86,0.2))"
            >
              <img
                src="/images/community-preview.svg"
                alt="Minigranja solar la Esmeralda"
                class="h-full w-full object-cover"
                loading="eager"
              />
            </div>
            <p class="font-inter text-[15px] text-white">
              Minigranja solar la Esmeralda
            </p>
            <div class="mt-2 flex items-center gap-2">
              <span
                class="rounded-full bg-accent-green px-2 py-1 font-inter text-[13px] font-medium text-white"
                >Disponible</span
              >
              <span
                class="flex items-center gap-1 rounded-full bg-[#fafafc] px-2.5 py-1"
              >
                <span class="font-inter text-[11px] text-purple-hover"
                  >5.3 km</span
                >
              </span>
            </div>
            <div class="mt-2 flex items-center gap-6">
              <span class="font-inter text-[11px] text-white"
                >12/50 cupos</span
              >
              <span class="font-inter text-[11px] text-white">250 kWp</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
