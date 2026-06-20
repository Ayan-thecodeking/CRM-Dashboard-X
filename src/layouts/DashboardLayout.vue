<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppSidebar from '@/components/layout/AppSidebar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import { useSidebar } from '@/composables/useSidebar'

const route = useRoute()
const { isCollapsed } = useSidebar()

const pageTitle = computed(() => route.meta.title ?? '')
</script>

<template>
  <div class="min-h-screen bg-slate-50 dark:bg-slate-950">
    <AppSidebar />

    <div
      class="flex min-h-screen flex-col transition-all duration-200 ease-in-out"
      :class="isCollapsed ? 'lg:pl-[72px]' : 'lg:pl-64'"
    >
      <AppHeader :title="pageTitle" />

      <main class="flex-1 p-4 sm:p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>
