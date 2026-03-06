<script setup lang="ts">
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const { animateOnScroll, staggerOnScroll } = useScrollAnimation()

onMounted(() => {
  gsap.registerPlugin(ScrollTrigger)

  // Hero animations (immediate, no scroll trigger)
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  heroTl
    .from('.hero-title', { opacity: 0, y: 80, duration: 1 })
    .from('.hero-description', { opacity: 0, y: 40, duration: 0.8 }, '-=0.5')
    .from('.hero-cta', { opacity: 0, y: 30, duration: 0.6 }, '-=0.4')
    .from('.hero-impact-card', { opacity: 0, x: 60, duration: 0.8 }, '-=0.6')

  // Section: Community Explainer
  animateOnScroll('.community-title', { y: 80, duration: 1 })
  staggerOnScroll('.community-text', 0.2)

  // Section: Solar Communities
  animateOnScroll('.solar-title', { y: 60 })
  staggerOnScroll('.solar-card', 0.2, { x: -40, y: 0 })

  // Section: Why Unergy
  animateOnScroll('.why-title', { y: 60 })
  staggerOnScroll('.benefit-item', 0.15)

  // Section: How it works
  animateOnScroll('.how-title', { y: 60 })
  animateOnScroll('.step-card', { x: -40, y: 0 })

  // Section: App download
  animateOnScroll('.app-subtitle', { y: 40 })
  animateOnScroll('.app-title', { y: 60 })
  staggerOnScroll('.store-badge', 0.2, { y: 30, scale: 0.9 })

  // Section: Payment plans
  animateOnScroll('.payment-title', { y: 60 })
  staggerOnScroll('.plan-card', 0.25, { x: 60, y: 0 })

  // Section: Reduce cost
  animateOnScroll('.reduce-title', { y: 60 })
  animateOnScroll('.reduce-phone', { y: 100, duration: 1.2 })
  staggerOnScroll('.reduce-text', 0.2)

  // Section: CTA
  animateOnScroll('.cta-title', { y: 60, duration: 1 })
  animateOnScroll('.cta-text', { y: 40 })
  staggerOnScroll('.cta-btn', 0.2, { y: 30, scale: 0.95 })

  // Section: Footer
  animateOnScroll('.footer-title', { y: 40 })
  animateOnScroll('.footer-text', { y: 30 })
  animateOnScroll('.footer-btn', { y: 20 })
})

onUnmounted(() => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
})

useHead({
  title: 'Unergy Vecinos - Ahorra con energía solar',
})
</script>

<template>
  <main>
    <TheNavbar />

    <div class="mx-auto max-w-[1728px] space-y-8 px-6">
      <TheHero />
      <SectionCommunityExplainer />
      <SectionSolarCommunities />
      <SectionWhyUnergy />
      <SectionHowItWorks />
      <SectionAppDownload />
      <SectionPaymentPlans />
      <SectionReduceCost />
      <SectionCTA />
      <TheFooter />
    </div>
  </main>
</template>
