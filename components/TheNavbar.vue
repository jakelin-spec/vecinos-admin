<script setup lang="ts">
const navLinks = [
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Planes', href: '#planes' },
  { label: 'Descargar app', href: '#descargar' },
]
</script>

<template>
  <nav
    class="absolute left-1/2 top-[81px] z-50 -translate-x-1/2"
    role="navigation"
    aria-label="Navegación principal"
  >
    <ul
      class="flex items-center gap-8 rounded-full bg-white/20 px-10 py-4 backdrop-blur-sm"
    >
      <li v-for="link in navLinks" :key="link.href">
        <a
          :href="link.href"
          class="font-poppins text-xl font-semibold text-gray-bg transition-colors hover:text-purple-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
        >
          {{ link.label }}
        </a>
      </li>
    </ul>
  </nav>
</template>
