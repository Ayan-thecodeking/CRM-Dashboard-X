<script setup>
import { Menu } from 'lucide-vue-next'
import { useSidebar } from '@/composables/useSidebar'
import ThemeToggle from './ThemeToggle.vue'

defineProps({
  title: { type: String, default: '' },
})

const { openMobile } = useSidebar()
</script>

<template>
  <header class="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 sm:px-6">
    <div class="flex items-center gap-3">
      <button
        type="button"
        class="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
        aria-label="Open menu"
        @click="openMobile"
      >
        <Menu :size="20" />
      </button>
      <h1 class="text-base font-semibold text-slate-900 dark:text-white">{{ title }}</h1>
    </div>

    <ThemeToggle />
  </header>
</template>
