<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  { label: 'Summary', to: { name: 'workspace-summary' } },
  { label: 'Deals', to: { name: 'workspace-deals' } },
]
</script>

<template>
  <div>
    <div class="mb-6 border-b border-slate-200 dark:border-slate-800">
      <nav class="-mb-px flex gap-6">
        <RouterLink
          v-for="tab in tabs"
          :key="tab.label"
          :to="tab.to"
          class="border-b-2 border-transparent px-1 pb-3 text-sm font-medium text-slate-500 transition-colors hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          active-class="!border-brand-600 !text-brand-600 dark:!text-brand-400"
        >
          {{ tab.label }}
        </RouterLink>
      </nav>
    </div>

    <RouterView />
  </div>
</template>
