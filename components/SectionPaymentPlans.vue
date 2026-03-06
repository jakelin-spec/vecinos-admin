<script setup lang="ts">
import { BarChart3, Coins, Zap, Calendar } from 'lucide-vue-next'
</script>

<template>
  <section
    id="planes"
    class="relative mx-auto max-w-[1458px] overflow-hidden rounded-3xl bg-dark-card px-6 py-24"
    aria-labelledby="payment-heading"
  >
    <!-- Background wave -->
    <div
      class="pointer-events-none absolute -left-[771px] -top-[205px] h-[1129px] w-[1334px] rotate-180 opacity-20"
      aria-hidden="true"
    >
      <div
        class="h-full w-full"
        style="background: radial-gradient(ellipse at center, rgba(123,97,255,0.3) 0%, transparent 60%)"
      />
    </div>

    <div class="relative z-10 ml-auto max-w-[706px]">
      <h2
        id="payment-heading"
        class="payment-title mb-16 max-w-[423px] font-poppins text-[40px] font-medium leading-[52px]"
      >
        Elige cómo quieres pagar tu energía
      </h2>

      <div class="space-y-10">
        <!-- Prepago -->
        <div
          class="plan-card flex items-center gap-8 rounded-3xl bg-purple-light px-12 py-8"
          role="article"
          aria-label="Plan Prepago"
        >
          <div class="relative shrink-0" aria-hidden="true">
            <BarChart3 class="absolute left-0 top-9 h-10 w-10" />
            <Coins class="ml-[18px] h-10 w-10" />
            <Zap class="ml-[45px] mt-1 h-10 w-10" />
          </div>
          <div>
            <h3 class="mb-5 font-poppins text-[32px] font-medium leading-8">
              Prepago
            </h3>
            <p class="max-w-[502px] font-poppins text-xl font-medium leading-8">
              Recargas tu energía por adelantado y obtienes un 15% de descuento
              inmediato. Ideal si te gusta tener control total.
            </p>
          </div>
        </div>

        <!-- Pospago -->
        <div
          class="plan-card flex items-center gap-8 rounded-3xl border border-white px-12 py-8"
          role="article"
          aria-label="Plan Pospago"
        >
          <div class="relative shrink-0" aria-hidden="true">
            <Coins class="ml-[23px] h-10 w-10" />
            <Zap class="ml-[45px] mt-0.5 h-10 w-10" />
            <Calendar class="mt-[-10px] h-10 w-10" />
          </div>
          <div>
            <h3 class="mb-5 font-poppins text-[32px] font-medium leading-8">
              Pospago
            </h3>
            <p class="max-w-[487px] font-poppins text-xl font-medium leading-8">
              Consumes primero y pagas después, con descuentos por pronto pago
              del 10% o 5%. Ideal si prefieres flexibilidad.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
