<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

const navLinks = [
  { label: 'Preguntas frecuentes', href: '#' },
  { label: 'Sobre Unergy', href: '#' },
  { label: 'Seguridad y contratos', href: '#' },
  { label: 'Política de privacidad', href: '#' },
  { label: 'Comunidades solares', href: '#' },
]
</script>

<template>
  <footer
    class="relative mx-auto max-w-[1458px] overflow-hidden rounded-3xl bg-dark-card px-20 py-24"
    role="contentinfo"
    aria-label="Pie de página"
  >
    <div class="flex items-start justify-between gap-64">
      <!-- Left column -->
      <div class="max-w-[537px]">
        <div class="mb-20">
          <h2 class="footer-title mb-6 font-poppins text-[40px] font-medium leading-[52px]">
            ¿Tienes dudas?
            <span class="text-gradient">Hablemos</span>
          </h2>
          <p class="footer-text mb-10 max-w-[502px] font-poppins text-xl leading-7 text-white">
            Si quieres saber si una comunidad solar es para ti, un asesor puede
            ayudarte a entender cómo funciona, resolver tus preguntas y
            acompañarte en el proceso.
          </p>
          <a
            href="#"
            class="footer-btn btn-gradient inline-flex items-center gap-5 rounded-2xl px-6 py-5 font-poppins text-xl font-medium transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card"
            aria-label="Contactar con un asesor"
          >
            Contactar
            <span class="flex items-center rounded-xl bg-white p-2">
              <ArrowUpRight class="h-8 w-8 text-dark" aria-hidden="true" />
            </span>
          </a>
        </div>

        <!-- Logo -->
        <img
          src="/images/logo-unergy.svg"
          alt="Unergy Vecinos"
          class="h-[56px] w-[303px]"
          width="303"
          height="56"
          loading="lazy"
        />
      </div>

      <!-- Right column -->
      <div class="space-y-14">
        <!-- Navigation -->
        <nav aria-label="Navegación del pie de página">
          <h3 class="mb-4 font-poppins text-2xl font-medium text-gray-muted">
            Navegación
          </h3>
          <ul class="space-y-2" role="list">
            <li v-for="link in navLinks" :key="link.label">
              <a
                :href="link.href"
                class="font-poppins text-xl text-white transition-colors hover:text-purple-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card"
              >
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>

        <!-- Download section -->
        <div>
          <h3 class="mb-7 font-poppins text-2xl font-medium text-gray-muted">
            Descargar aplicación
          </h3>
          <div
            class="flex items-center gap-8"
            role="group"
            aria-label="Descargar la app"
          >
            <a
              href="#"
              class="inline-block overflow-hidden rounded-lg border border-[#a6a6a6] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card"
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
              class="inline-block overflow-hidden rounded-lg border border-[#a6a6a6] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card"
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
      </div>
    </div>
  </footer>
</template>
