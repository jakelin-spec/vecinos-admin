<script setup lang="ts">
const navLinks = [
  { label: 'Comunidades', href: '/dashboard' },
  { label: 'Generadores', href: '/dashboard/generadores' },
  { label: 'Reportes', href: '/dashboard/reportes' },
]
</script>

<template>
  <div class="min-h-screen bg-dark-card">
    <!-- Header -->
    <header
      class="sticky top-0 z-50 flex items-center justify-between border-b border-black bg-white/5 px-6 h-[72px]"
      role="banner"
    >
      <!-- Logo -->
      <div class="w-[140px]">
        <img
          src="/images/logo-unergy.svg"
          alt="Unergy Vecinos"
          class="h-[26px] w-[140px]"
          width="140"
          height="26"
        />
      </div>

      <!-- Navigation + Avatar -->
      <nav
        class="flex items-center gap-4"
        role="navigation"
        aria-label="Navegación del dashboard"
      >
        <NuxtLink
          v-for="link in navLinks"
          :key="link.href"
          :to="link.href"
          class="px-4 py-2 font-poppins text-base font-medium text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-2 focus-visible:ring-offset-dark-card"
        >
          {{ link.label }}
        </NuxtLink>

        <!-- User avatar -->
        <div
          class="flex h-10 w-10 items-center justify-center rounded-full"
          style="background: linear-gradient(135deg, #c27aff 0%, #9810fa 100%)"
          aria-label="Perfil de usuario"
          role="button"
          tabindex="0"
        >
          <span class="font-inter text-base font-semibold text-white">U</span>
        </div>
      </nav>
    </header>

    <!-- Main content -->
    <main class="px-6 pt-12 pb-16">
      <slot />
    </main>
  </div>
</template>
