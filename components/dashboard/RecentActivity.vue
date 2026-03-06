<script setup lang="ts">
const activities = [
  {
    emoji: '\u26A1',
    name: 'Sun Factory',
    description: 'Generó 245 kWh',
    time: 'Hace 2 horas',
  },
  {
    emoji: '\uD83D\uDC64',
    name: 'El sol',
    description: 'Nuevo miembro registrado',
    time: 'Hace 4 horas',
  },
  {
    emoji: '\uD83D\uDCCA',
    name: 'Techo',
    description: 'Distribuyó 180 kWh',
    time: 'Hace 6 horas',
  },
  {
    emoji: '\uD83D\uDD27',
    name: 'Sun Factory',
    description: 'Mantenimiento completado',
    time: 'Hace 1 día',
  },
]
</script>

<template>
  <section
    class="activity-card rounded-2xl border-[2.4px] border-accent-yellow bg-white/10 px-[34px] pt-[34px] pb-[2px]"
    aria-labelledby="activity-heading"
  >
    <h2
      id="activity-heading"
      class="mb-6 font-poppins text-[21px] font-semibold text-white"
    >
      Actividad Reciente
    </h2>

    <div class="space-y-4">
      <div
        v-for="(activity, index) in activities"
        :key="index"
        class="activity-item flex items-center justify-between rounded-[14px] bg-white/5 px-4 py-4"
      >
        <div class="flex items-center gap-4">
          <!-- Emoji avatar -->
          <div
            class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
            style="background: linear-gradient(135deg, #c27aff 0%, #9810fa 100%)"
            aria-hidden="true"
          >
            <span class="text-2xl">{{ activity.emoji }}</span>
          </div>

          <!-- Text -->
          <div>
            <p class="font-poppins text-base font-medium text-white">
              {{ activity.name }}
            </p>
            <p class="font-poppins text-sm text-white/60">
              {{ activity.description }}
            </p>
          </div>
        </div>

        <!-- Time -->
        <span class="font-poppins text-sm text-white/40 whitespace-nowrap">
          {{ activity.time }}
        </span>
      </div>
    </div>
  </section>
</template>
