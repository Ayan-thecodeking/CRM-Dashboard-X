<script setup>
import { ref, watch, computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
import { Inbox } from 'lucide-vue-next'
import DealCard from './DealCard.vue'

const props = defineProps({
  stage: { type: Object, required: true },
  deals: { type: Array, required: true },
})

const emit = defineEmits(['move'])

// vue-draggable-plus needs a local mutable list to drive the drag visuals;
// we mirror the store's filtered deals into it and only emit back up
// when a card is actually dropped into this column from elsewhere
const localDeals = ref([...props.deals])

watch(
  () => props.deals,
  (next) => {
    localDeals.value = [...next]
  }
)

function onAdd(event) {
  const movedDeal = localDeals.value[event.newIndex]
  if (movedDeal) {
    emit('move', { dealId: movedDeal.id, newStage: props.stage.key })
  }
}

const totalValue = computed(() =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    props.deals.reduce((sum, d) => sum + d.value, 0)
  )
)

const headerAccentColor = computed(() => {
  return props.stage.key === 'starts_conversation' ? 'bg-blue-500' : 'bg-purple-500'
})
</script>

<template>
  <div class="flex w-[320px] shrink-0 flex-col overflow-hidden rounded-2xl bg-slate-100/80 shadow-sm ring-1 ring-slate-200/50 dark:bg-slate-900/60 dark:ring-slate-800/50">
    <div :class="['h-1 w-full', headerAccentColor]" />
    <div class="flex items-center justify-between px-3 pb-2 pt-3">
      <div class="flex items-center gap-2">
        <h3 class="text-sm font-bold text-slate-800 dark:text-slate-100">{{ stage.label }}</h3>
        <span class="flex h-5 items-center justify-center rounded-full bg-slate-200 px-2 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {{ deals.length }}
        </span>
      </div>
      <span class="text-xs font-semibold text-slate-500 dark:text-slate-400">{{ totalValue }}</span>
    </div>

    <VueDraggable
      v-model="localDeals"
      :animation="200"
      group="deals"
      ghost-class="opacity-50"
      class="flex min-h-[150px] flex-1 flex-col gap-2 overflow-y-auto scrollbar-thin p-2"
      @add="onAdd"
    >
      <DealCard v-for="deal in localDeals" :key="deal.id" :deal="deal" />
    </VueDraggable>

    <div v-if="deals.length === 0" class="flex flex-col items-center justify-center px-4 pb-8 pt-4 text-center">
      <div class="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/50 text-slate-400 dark:bg-slate-800/50 dark:text-slate-500">
        <Inbox class="h-5 w-5" />
      </div>
      <p class="text-sm font-medium text-slate-500 dark:text-slate-400">No deals yet</p>
      <p class="mt-1 text-xs text-slate-400 dark:text-slate-500">Drag a deal here.</p>
    </div>
  </div>
</template>
