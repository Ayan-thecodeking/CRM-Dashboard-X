import { ref } from 'vue'
import { defineStore } from 'pinia'
import { dealsApi } from '@/services/deals'

export const STAGES = [
  { key: 'starts_conversation', label: 'Starts Conversation' },
  { key: 'negotiation', label: 'Negotiation' },
]

export const useDealsStore = defineStore('deals', () => {
  const deals = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  async function fetchDeals() {
    isLoading.value = true
    error.value = null
    try {
      // kanban board shows everything at once, no pagination on this view
      const { data } = await dealsApi.getAll({ _sort: 'createdAt', _order: 'desc' })
      deals.value = data
    } catch (err) {
      error.value = 'Failed to load deals. Please try again.'
    } finally {
      isLoading.value = false
    }
  }

  async function createDeal({ title, value }) {
    const newDeal = await dealsApi.create({
      title,
      value,
      stage: STAGES[0].key,
      createdAt: new Date().toISOString(),
    })
    deals.value.unshift(newDeal)
    return newDeal
  }

  async function moveDeal(dealId, newStage) {
    const deal = deals.value.find((d) => d.id === dealId)
    if (!deal) return

    const previousStage = deal.stage
    deal.stage = newStage // optimistic update

    try {
      await dealsApi.updateStage(dealId, newStage)
    } catch (err) {
      deal.stage = previousStage // rollback
      error.value = 'Failed to move deal. Reverted.'
      throw err
    }
  }

  return {
    deals,
    isLoading,
    error,
    fetchDeals,
    createDeal,
    moveDeal,
  }
})
