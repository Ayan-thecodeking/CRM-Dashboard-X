<script setup>
import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-vue-next'
import { useSidebar } from '@/composables/useSidebar'
import { navItems } from './navItems'
import SidebarNavItem from './SidebarNavItem.vue'

const { isCollapsed, isMobileOpen, toggleCollapsed, closeMobile } = useSidebar()
</script>

<template>
  <!-- mobile overlay -->
  <Transition
    enter-active-class="transition-opacity duration-200"
    leave-active-class="transition-opacity duration-200"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isMobileOpen"
      class="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
      @click="closeMobile"
    />
  </Transition>

  <aside
    class="fixed inset-y-0 left-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-200 ease-in-out dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0"
    :class="[
      isCollapsed ? 'lg:w-[72px]' : 'lg:w-64',
      isMobileOpen ? 'w-64 translate-x-0' : 'w-64 -translate-x-full',
    ]"
  >
    <div class="flex h-16 shrink-0 items-center justify-between px-4">
      <div class="flex items-center gap-2 overflow-hidden">
        <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
          C
        </div>
        <span v-if="!isCollapsed" class="truncate text-sm font-semibold text-slate-900 dark:text-white">
          CRM Dashboard
        </span>
      </div>
      <button
        type="button"
        class="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
        aria-label="Close menu"
        @click="closeMobile"
      >
        <X :size="18" />
      </button>
    </div>

    <nav class="flex-1 space-y-1 overflow-y-auto scrollbar-thin px-3 py-2">
      <SidebarNavItem
        v-for="item in navItems"
        :key="item.label"
        :item="item"
        :collapsed="isCollapsed"
      />
    </nav>

    <div class="hidden shrink-0 border-t border-slate-200 p-3 dark:border-slate-800 lg:block">
      <button
        type="button"
        class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
        :aria-label="isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        @click="toggleCollapsed"
      >
        <component :is="isCollapsed ? PanelLeftOpen : PanelLeftClose" :size="18" class="shrink-0" />
        <span v-if="!isCollapsed">Collapse</span>
      </button>
    </div>
  </aside>
</template>
