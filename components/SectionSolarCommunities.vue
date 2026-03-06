<script setup lang="ts">
const communities = [
  {
    image: '/images/community-1.svg',
    label: 'La paz Cesar',
  },
  {
    image: '/images/community-2.svg',
    label: '',
  },
  {
    image: '/images/community-3.svg',
    badge: 'Generando desde 2020',
  },
]
</script>

<template>
  <section
    class="relative overflow-hidden rounded-3xl bg-dark-card px-6 py-24"
    aria-labelledby="solar-communities-heading"
  >
    <!-- Background pattern -->
    <div
      class="pointer-events-none absolute inset-0 opacity-20"
      aria-hidden="true"
    >
      <div
        class="h-full w-full"
        style="background: radial-gradient(circle at 30% 50%, rgba(123,97,255,0.15) 0%, transparent 50%)"
      />
    </div>

    <div class="relative z-10 mx-auto max-w-[1458px]">
      <h2
        id="solar-communities-heading"
        class="solar-title mx-auto mb-16 max-w-[732px] text-center font-poppins text-[52px] font-medium leading-[63px]"
      >
        Comunidades solares que ya están funcionando
      </h2>

      <div class="flex items-center gap-10">
        <div
          v-for="(community, index) in communities"
          :key="index"
          class="solar-card group relative h-[592px] flex-1 overflow-hidden rounded-4xl"
        >
          <img
            :src="community.image"
            :alt="community.label || 'Comunidad solar'"
            class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          <!-- Label overlay -->
          <div
            v-if="community.label"
            class="absolute left-1/2 top-[116px] -translate-x-1/2 rounded-3xl bg-white/30 px-7 py-6 backdrop-blur-sm"
          >
            <p class="text-center font-poppins text-[28px] font-medium text-white">
              {{ community.label }}
            </p>
          </div>

          <!-- Badge overlay -->
          <div
            v-if="community.badge"
            class="absolute bottom-[75px] left-1/2 -translate-x-1/2 rounded-3xl bg-white/30 px-7 py-6 backdrop-blur-sm"
          >
            <p class="font-poppins text-2xl font-semibold text-white whitespace-nowrap">
              {{ community.badge }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
