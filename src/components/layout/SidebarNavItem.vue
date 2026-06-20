<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronDown } from 'lucide-vue-next'

const props = defineProps({
  item: { type: Object, required: true },
  collapsed: { type: Boolean, default: false },
})

const route = useRoute()

const hasChildren = computed(() => Array.isArray(props.item.children))

const isChildActive = computed(() => {
  if (!hasChildren.value) return false
  return props.item.children.some((child) => route.path.startsWith(child.to))
})

const isOpen = ref(isChildActive.value)
</script>

<template>
  <div>
    <RouterLink
      v-if="!hasChildren"
      :to="item.to"
      class="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      active-class="!bg-brand-50 !text-brand-700 dark:!bg-brand-500/10 dark:!text-brand-400"
    >
      <component :is="item.icon" :size="18" class="shrink-0" />
      <span v-if="!collapsed" class="truncate">{{ item.label }}</span>
    </RouterLink>

    <button
      v-else
      type="button"
      class="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
      :class="{ 'text-brand-700 dark:text-brand-400': isChildActive }"
      @click="isOpen = !isOpen"
    >
      <component :is="item.icon" :size="18" class="shrink-0" />
      <span v-if="!collapsed" class="flex-1 truncate text-left">{{ item.label }}</span>
      <ChevronDown
        v-if="!collapsed"
        :size="16"
        class="shrink-0 transition-transform duration-200"
        :class="{ '-rotate-180': isOpen }"
      />
    </button>

    <div
      v-if="hasChildren && !collapsed"
      class="grid transition-all duration-200 ease-in-out"
      :style="{ gridTemplateRows: isOpen ? '1fr' : '0fr' }"
    >
      <div class="overflow-hidden">
        <div class="ml-4 mt-1 flex flex-col gap-1 border-l border-slate-200 pl-4 dark:border-slate-800">
          <RouterLink
            v-for="child in item.children"
            :key="child.to"
            :to="child.to"
            class="rounded-lg px-3 py-1.5 text-sm text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            active-class="!text-brand-700 font-medium dark:!text-brand-400"
          >
            {{ child.label }}
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
