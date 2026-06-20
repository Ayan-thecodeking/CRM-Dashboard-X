<script setup>
defineProps({
  deal: { type: Object, required: true },
})

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}
</script>

<template>
  <div class="cursor-grab rounded-lg border border-slate-200 bg-white p-3 shadow-sm active:cursor-grabbing dark:border-slate-800 dark:bg-slate-900">
    <p class="text-sm font-medium text-slate-900 dark:text-white">{{ deal.title }}</p>
    <p class="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
      {{ formatCurrency(deal.value) }}
    </p>
  </div>
</template>
