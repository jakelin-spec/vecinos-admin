<script setup lang="ts">
import { Banknote, Sun, BarChart3 } from 'lucide-vue-next'

const benefits = [
  {
    icon: Banknote,
    text: 'Ahorra en tu factura de energía',
  },
  {
    icon: Sun,
    text: 'Accede a energía solar sin instalaciones',
  },
  {
    icon: BarChart3,
    text: 'Controla tu consumo desde el celular',
  },
]
</script>

<template>
  <section
    id="beneficios"
    class="relative px-6 py-32"
    aria-labelledby="why-unergy-heading"
  >
    <div class="mx-auto flex max-w-[1553px] items-center gap-20">
      <!-- Left: Benefits -->
      <div class="max-w-[749px]">
        <h2
          id="why-unergy-heading"
          class="why-title mb-16 font-poppins text-[52px] font-medium leading-[63px]"
        >
          ¿Por qué usar Unergy Vecinos?
        </h2>

        <div class="relative">
          <ul class="space-y-5" role="list">
            <li
              v-for="(benefit, index) in benefits"
              :key="index"
              class="benefit-item flex items-center gap-8 rounded-3xl bg-white/10 px-12 py-8"
            >
              <div
                class="flex shrink-0 items-center rounded-full border border-white p-4"
                aria-hidden="true"
              >
                <component :is="benefit.icon" class="h-10 w-10" />
              </div>
              <p class="font-poppins text-2xl font-medium">
                {{ benefit.text }}
              </p>
            </li>
          </ul>
          <!-- Bottom fade -->
          <div
            class="pointer-events-none absolute -bottom-20 left-0 h-32 w-full bg-dark blur-[39px]"
            aria-hidden="true"
          />
        </div>
      </div>

      <!-- Right: Image -->
      <div class="h-[744px] flex-shrink-0 overflow-hidden rounded-3xl">
        <img
          src="/images/why-unergy.svg"
          alt="Familia disfrutando energía solar"
          class="h-full w-full object-cover"
          width="720"
          height="744"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>
