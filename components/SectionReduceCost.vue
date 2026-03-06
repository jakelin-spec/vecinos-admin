<script setup lang="ts">
</script>

<template>
  <section
    class="relative mx-auto max-w-[1458px] overflow-hidden rounded-3xl bg-dark-card px-6 py-24"
    aria-labelledby="reduce-cost-heading"
  >
    <!-- Background wave/gradient -->
    <div
      class="pointer-events-none absolute bottom-0 left-0 right-0 h-[400px]"
      style="background: linear-gradient(0deg, rgba(252,255,82,0.08) 0%, transparent 100%)"
      aria-hidden="true"
    />

    <div class="relative z-10">
      <div class="flex items-start justify-between">
        <!-- Left text -->
        <div class="max-w-[423px]">
          <h2
            id="reduce-cost-heading"
            class="reduce-title mt-[409px] font-poppins text-[40px] font-medium leading-[52px]"
          >
            Reduce el costo de tu energía desde el primer mes.
          </h2>
          <div class="my-8 h-px w-[425px] bg-white/30" aria-hidden="true" />
          <p class="reduce-text font-poppins text-2xl font-medium leading-8 text-white">
            Paga menos por tu energía conectándote a una uGranja solar cercana.
            El ahorro se ve en tu factura.
          </p>
        </div>

        <!-- Center phone mockup -->
        <div class="reduce-phone absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <img
            src="/images/iphone-mockup.svg"
            alt="Mockup del iPhone mostrando ahorro de energía"
            class="h-[658px] w-auto object-contain"
            loading="lazy"
          />
        </div>

        <!-- Right text -->
        <div class="max-w-[441px]">
          <p class="reduce-text mt-[153px] font-poppins text-xl leading-7 text-white">
            <span class="font-semibold"
              >Al unirte a una comunidad solar, reduces tu costo de energía
              porque parte de lo que consumes se genera con el sol, una fuente
              gratuita y local. </span
            >
            <span
              >Esto disminuye los costos asociados a la energía tradicional,
              como producción, transporte y variaciones de precio, permitiéndote
              pagar menos y tener mayor estabilidad en tu factura.</span
            >
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
