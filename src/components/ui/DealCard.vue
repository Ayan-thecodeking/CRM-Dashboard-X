<script setup>
import { computed } from 'vue'
import { useTimeAgo } from '@vueuse/core'
import { Clock } from 'lucide-vue-next'

const props = defineProps({
  deal: { type: Object, required: true },
})

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

const initials = computed(() => {
  const words = props.deal.title.split(' ')
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase()
  return words[0].slice(0, 2).toUpperCase()
})

const timeAgo = useTimeAgo(() => new Date(props.deal.createdAt))
</script>

<template>
  <div class="group relative cursor-grab rounded-xl border border-slate-200 bg-white p-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md active:cursor-grabbing dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-700">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 overflow-hidden">
        <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200 text-xs font-semibold text-brand-700 dark:from-brand-900/50 dark:to-brand-800/50 dark:text-brand-300">
          {{ initials }}
        </div>
        <h4 class="truncate text-sm font-semibold text-slate-900 dark:text-white">
          {{ deal.title }}
        </h4>
      </div>
    </div>
    
    <div class="mt-2.5 flex items-center justify-between">
      <div class="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
        <Clock class="h-3 w-3" />
        <span>{{ timeAgo }}</span>
      </div>
      <span class="shrink-0 inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
        {{ formatCurrency(deal.value) }}
      </span>
    </div>
  </div>
</template>
