<script setup>
import { ref, watch, computed } from 'vue'
import { VueDraggable } from 'vue-draggable-plus'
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
</script>

<template>
  <div class="flex w-72 shrink-0 flex-col rounded-xl bg-slate-100 dark:bg-slate-900/60">
    <div class="flex items-center justify-between px-3 pb-2 pt-3">
      <div class="flex items-center gap-2">
        <h3 class="text-sm font-semibold text-slate-700 dark:text-slate-200">{{ stage.label }}</h3>
        <span class="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {{ deals.length }}
        </span>
      </div>
      <span class="text-xs font-medium text-slate-400">{{ totalValue }}</span>
    </div>

    <VueDraggable
      v-model="localDeals"
      :animation="150"
      group="deals"
      ghost-class="opacity-40"
      class="flex min-h-[120px] flex-1 flex-col gap-2 overflow-y-auto scrollbar-thin px-3 pb-3"
      @add="onAdd"
    >
      <DealCard v-for="deal in localDeals" :key="deal.id" :deal="deal" />
    </VueDraggable>

    <p v-if="deals.length === 0" class="px-3 pb-4 text-center text-xs text-slate-400">
      No deals yet
    </p>
  </div>
</template>
