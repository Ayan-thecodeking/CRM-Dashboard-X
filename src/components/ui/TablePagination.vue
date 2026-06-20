<script setup>
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-vue-next'

defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true },
  total: { type: Number, required: true },
  pageSize: { type: Number, required: true },
  pageSizes: { type: Array, required: true },
})

const emit = defineEmits(['update:page', 'update:pageSize'])

const navBtnClass =
  'rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent dark:text-slate-400 dark:hover:bg-slate-800'
</script>

<template>
  <div class="flex flex-col gap-3 border-t border-slate-200 px-4 py-3 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
    <div class="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
      <span>Rows per page</span>
      <select
        :value="pageSize"
        class="rounded-lg border border-slate-300 bg-white px-2 py-1 text-sm text-slate-700 focus:border-brand-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        @change="emit('update:pageSize', Number($event.target.value))"
      >
        <option v-for="size in pageSizes" :key="size" :value="size">{{ size }}</option>
      </select>
    </div>

    <div class="flex items-center gap-3">
      <span class="text-sm text-slate-500 dark:text-slate-400">
        Page {{ page }} of {{ totalPages }} · {{ total }} total
      </span>
      <div class="flex items-center gap-1">
        <button :class="navBtnClass" :disabled="page === 1" aria-label="First page" @click="emit('update:page', 1)">
          <ChevronsLeft :size="16" />
        </button>
        <button :class="navBtnClass" :disabled="page === 1" aria-label="Previous page" @click="emit('update:page', page - 1)">
          <ChevronLeft :size="16" />
        </button>
        <button :class="navBtnClass" :disabled="page === totalPages" aria-label="Next page" @click="emit('update:page', page + 1)">
          <ChevronRight :size="16" />
        </button>
        <button :class="navBtnClass" :disabled="page === totalPages" aria-label="Last page" @click="emit('update:page', totalPages)">
          <ChevronsRight :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>
