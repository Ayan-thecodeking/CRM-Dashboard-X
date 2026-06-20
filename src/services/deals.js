import { apiClient } from '@/api/client'

export const dealsApi = {
  getAll(params) {
    return apiClient.get('/deals', { params }).then((res) => ({
      data: res.data,
      total: Number(res.headers['x-total-count'] ?? res.data.length),
    }))
  },

  create(payload) {
    return apiClient.post('/deals', payload).then((res) => res.data)
  },

  updateStage(id, stage) {
    return apiClient.patch(`/deals/${id}`, { stage }).then((res) => res.data)
  },
}
