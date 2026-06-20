<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: String, required: true },
  icon: { type: [Object, Function], required: true },
  trend: { type: String, default: null }, // e.g. "+12.4%"
  trendDirection: { type: String, default: 'up' }, // 'up' | 'down'
})
</script>

<template>
  <div class="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
    <div class="flex items-center justify-between">
      <span class="text-sm font-medium text-slate-500 dark:text-slate-400">{{ label }}</span>
      <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
        <component :is="icon" :size="18" />
      </div>
    </div>
    <p class="mt-3 text-2xl font-semibold text-slate-900 dark:text-white">{{ value }}</p>
    <p
      v-if="trend"
      class="mt-1 text-xs font-medium"
      :class="trendDirection === 'up' ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'"
    >
      {{ trend }} vs last month
    </p>
  </div>
</template>
