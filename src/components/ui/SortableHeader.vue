<script setup>
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-vue-next'

const props = defineProps({
  label: { type: String, required: true },
  sortKey: { type: String, required: true },
  currentSort: { type: Object, required: true }, // { key, order }
})

const emit = defineEmits(['sort'])

function icon() {
  if (props.currentSort.key !== props.sortKey) return ArrowUpDown
  return props.currentSort.order === 'asc' ? ArrowUp : ArrowDown
}
</script>

<template>
  <button
    type="button"
    class="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
    @click="emit('sort', sortKey)"
  >
    {{ label }}
    <component
      :is="icon()"
      :size="13"
      :class="currentSort.key === sortKey ? 'text-brand-600 dark:text-brand-400' : 'text-slate-300 dark:text-slate-600'"
    />
  </button>
</template>
