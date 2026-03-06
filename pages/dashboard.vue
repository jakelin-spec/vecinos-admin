<script setup lang="ts">
import { Zap, Battery, Users } from 'lucide-vue-next'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

definePageMeta({
  layout: 'dashboard',
})

useHead({
  title: 'Panel de Control - Unergy Vecinos',
})

const kpis = [
  { icon: Zap, label: 'Energía total disponible', value: '2.847 kw' },
  { icon: Battery, label: 'Energía total entregada', value: '1.847 kw' },
  { icon: Users, label: 'Comunidades activas', value: '10' },
  { icon: Users, label: 'Total miembros', value: '50' },
]

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)

  // Title animation
  gsap.from('.dash-title', {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: 'power3.out',
  })

  // KPI cards stagger
  gsap.from('.kpi-card', {
    opacity: 0,
    y: 50,
    duration: 0.6,
    stagger: 0.12,
    ease: 'power2.out',
    delay: 0.3,
  })

  // Middle row cards
  gsap.from('.energy-card', {
    opacity: 0,
    x: -40,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.energy-card',
      start: 'top 85%',
    },
  })

  gsap.from('.map-card', {
    opacity: 0,
    x: 40,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.map-card',
      start: 'top 85%',
    },
  })

  // Bar chart animation
  gsap.from('.bar-1', {
    scaleY: 0,
    transformOrigin: 'bottom',
    duration: 1,
    ease: 'power2.out',
    delay: 0.8,
  })
  gsap.from('.bar-2', {
    scaleY: 0,
    transformOrigin: 'bottom',
    duration: 1,
    ease: 'power2.out',
    delay: 1,
  })

  // Activity section
  gsap.from('.activity-card', {
    opacity: 0,
    y: 50,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.activity-card',
      start: 'top 85%',
    },
  })

  gsap.from('.activity-item', {
    opacity: 0,
    x: -30,
    duration: 0.5,
    stagger: 0.1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.activity-card',
      start: 'top 80%',
    },
  })
})

onUnmounted(() => {
  ScrollTrigger.getAll().forEach((t) => t.kill())
})
</script>

<template>
  <div class="mx-auto max-w-[1128px] space-y-12">
    <!-- Page title -->
    <div class="dash-title">
      <h1 class="font-poppins text-[42px] font-semibold leading-[63px] text-white">
        Panel de Control
      </h1>
      <p class="font-poppins text-lg text-white/70">
        Gestión de comunidades energéticas
      </p>
    </div>

    <!-- KPI Cards row -->
    <div class="grid grid-cols-4 gap-6">
      <DashboardKpiCard
        v-for="kpi in kpis"
        :key="kpi.label"
        :icon="kpi.icon"
        :label="kpi.label"
        :value="kpi.value"
      />
    </div>

    <!-- Middle row: Distribution + Map -->
    <div class="grid grid-cols-2 gap-6">
      <DashboardEnergyDistribution />
      <DashboardGeneratorsMap />
    </div>

    <!-- Recent Activity -->
    <DashboardRecentActivity />
  </div>
</template>
