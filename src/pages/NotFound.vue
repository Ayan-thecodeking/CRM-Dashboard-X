<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center gap-3 px-4 text-center">
    <p class="text-sm font-medium text-brand-600">404</p>
    <h1 class="text-2xl font-semibold text-slate-900 dark:text-white">Page not found</h1>
    <p class="text-sm text-slate-500 dark:text-slate-400">The page you're looking for doesn't exist.</p>
    <RouterLink
      to="/workspace"
      class="mt-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
    >
      Back to workspace
    </RouterLink>
  </div>
</template>
