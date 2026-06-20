import { apiClient } from '@/api/client'

export const ibsApi = {
  getAll(params) {
    return apiClient.get('/ibs', { params }).then((res) => ({
      data: res.data,
      total: Number(res.headers['x-total-count'] ?? res.data.length),
    }))
  },
}
