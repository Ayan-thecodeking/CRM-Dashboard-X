<script setup>
import { ref, computed, onMounted } from 'vue'
import { Plus } from 'lucide-vue-next'
import { useDealsStore, STAGES } from '@/stores/deals'
import KanbanColumn from '@/components/ui/KanbanColumn.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import CreateDealForm from '@/components/ui/CreateDealForm.vue'
import KanbanColumnSkeleton from '@/components/ui/KanbanColumnSkeleton.vue'

const dealsStore = useDealsStore()
const isModalOpen = ref(false)

const dealsByStage = computed(() => {
  const grouped = {}
  for (const stage of STAGES) {
    grouped[stage.key] = dealsStore.deals.filter((d) => d.stage === stage.key)
  }
  return grouped
})

async function handleMove({ dealId, newStage }) {
  try {
    await dealsStore.moveDeal(dealId, newStage)
  } catch {
    // error message already set on the store, card visually reverts
    // because dealsByStage is derived from store state
  }
}

async function handleCreate(payload) {
  await dealsStore.createDeal(payload)
  isModalOpen.value = false
}

onMounted(() => {
  dealsStore.fetchDeals()
})
</script>

<template>
  <div>
    <div class="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p class="text-sm text-slate-500 dark:text-slate-400">
        Drag deals between stages to update their progress.
      </p>
      <button
        type="button"
        class="flex w-fit items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-2 text-sm font-medium text-white hover:bg-brand-700"
        @click="isModalOpen = true"
      >
        <Plus :size="16" />
        New Deal
      </button>
    </div>

    <p v-if="dealsStore.error" class="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
      {{ dealsStore.error }}
    </p>

    <div v-if="dealsStore.isLoading" class="flex gap-4 overflow-x-auto pb-2">
      <KanbanColumnSkeleton v-for="stage in STAGES" :key="stage.key" />
    </div>

    <div v-else class="flex gap-4 overflow-x-auto pb-2">
      <KanbanColumn
        v-for="stage in STAGES"
        :key="stage.key"
        :stage="stage"
        :deals="dealsByStage[stage.key]"
        @move="handleMove"
      />
    </div>

    <BaseModal v-if="isModalOpen" title="Create Deal" @close="isModalOpen = false">
      <CreateDealForm @submit="handleCreate" @cancel="isModalOpen = false" />
    </BaseModal>
  </div>
</template>
