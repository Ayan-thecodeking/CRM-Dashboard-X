<script setup>
import { ArrowDownToLine, ArrowUpFromLine, UserPlus, Users } from 'lucide-vue-next'
import MetricCard from '@/components/ui/MetricCard.vue'

// static for now - no dedicated metrics endpoint in the assignment scope,
// would normally come from a /metrics or aggregation endpoint
const metrics = [
  { label: 'Deposits', value: '$284,920', icon: ArrowDownToLine, trend: '+8.2%', trendDirection: 'up' },
  { label: 'Withdrawals', value: '$96,410', icon: ArrowUpFromLine, trend: '-3.1%', trendDirection: 'down' },
  { label: 'FTD', value: '142', icon: UserPlus, trend: '+12.4%', trendDirection: 'up' },
  { label: 'Active Traders', value: '1,028', icon: Users, trend: '+5.6%', trendDirection: 'up' },
]
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <MetricCard
      v-for="metric in metrics"
      :key="metric.label"
      v-bind="metric"
    />
  </div>
</template>
