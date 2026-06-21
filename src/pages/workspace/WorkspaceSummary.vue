<script setup>
import { computed } from 'vue'
import { ArrowDownToLine, ArrowUpFromLine, UserPlus, Users, Sunrise, Sun, Moon } from 'lucide-vue-next'
import MetricCard from '@/components/ui/MetricCard.vue'

// static for now - no dedicated metrics endpoint in the assignment scope,
// would normally come from a /metrics or aggregation endpoint
const metrics = [
  { label: 'Deposits', value: '$284,920', icon: ArrowDownToLine, trend: '+8.2%', trendDirection: 'up' },
  { label: 'Withdrawals', value: '$96,410', icon: ArrowUpFromLine, trend: '-3.1%', trendDirection: 'down' },
  { label: 'FTD', value: '142', icon: UserPlus, trend: '+12.4%', trendDirection: 'up' },
  { label: 'Active Traders', value: '1,028', icon: Users, trend: '+5.6%', trendDirection: 'up' },
]

const timeGreeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 12) return { text: 'Good morning', icon: Sunrise, color: 'text-amber-500' }
  if (hour < 18) return { text: 'Good afternoon', icon: Sun, color: 'text-amber-500' }
  return { text: 'Good evening', icon: Moon, color: 'text-indigo-400' }
})
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div>
        <h2 class="text-2xl font-bold text-slate-900 dark:text-white">
          {{ timeGreeting.text }}! 👋
        </h2>
        <p class="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Here is what's happening in your workspace today.
        </p>
      </div>
      <div class="hidden sm:block">
        <component :is="timeGreeting.icon" :class="['h-12 w-12', timeGreeting.color]" />
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard
        v-for="metric in metrics"
        :key="metric.label"
        v-bind="metric"
      />
    </div>
  </div>
</template>
