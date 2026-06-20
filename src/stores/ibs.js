import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { ibsApi } from '@/services/ibs'
import { buildQueryParams } from '@/utils/queryParams'

const PAGE_SIZES = [25, 50, 100]

export const useIbsStore = defineStore('ibs', () => {
  const ibs = ref([])
  const total = ref(0)
  const isLoading = ref(false)
  const error = ref(null)

  const sort = ref({ key: null, order: null })
  const filters = ref({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    state: '',
  })
  const page = ref(1)
  const pageSize = ref(PAGE_SIZES[0])

  const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))

  async function fetchIbs() {
    isLoading.value = true
    error.value = null
    try {
      const params = buildQueryParams({
        sort: sort.value,
        filters: filters.value,
        pagination: { page: page.value, pageSize: pageSize.value },
      })
      const result = await ibsApi.getAll(params)
      ibs.value = result.data
      total.value = result.total
    } catch (err) {
      error.value = 'Failed to load partners. Please try again.'
    } finally {
      isLoading.value = false
    }
  }

  // 1st click asc, 2nd click desc, 3rd click clears sorting
  function toggleSort(key) {
    if (sort.value.key !== key) {
      sort.value = { key, order: 'asc' }
    } else if (sort.value.order === 'asc') {
      sort.value = { key, order: 'desc' }
    } else {
      sort.value = { key: null, order: null }
    }
    page.value = 1
    fetchIbs()
  }

  function setFilter(field, value) {
    filters.value[field] = value
    page.value = 1
    fetchIbs()
  }

  function setPage(newPage) {
    if (newPage < 1 || newPage > totalPages.value) return
    page.value = newPage
    fetchIbs()
  }

  function setPageSize(size) {
    pageSize.value = size
    page.value = 1
    fetchIbs()
  }

  return {
    ibs,
    total,
    totalPages,
    isLoading,
    error,
    sort,
    filters,
    page,
    pageSize,
    pageSizes: PAGE_SIZES,
    fetchIbs,
    toggleSort,
    setFilter,
    setPage,
    setPageSize,
  }
})
