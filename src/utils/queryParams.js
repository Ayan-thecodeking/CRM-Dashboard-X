/**
 * Builds a json-server compatible query params object.
 *
 * sort:   { key: 'username', order: 'asc' | 'desc' | null }
 * filters: { username: 'john', email: 'gmail' }  -> becomes {field}_like
 * pagination: { page: 1, pageSize: 25 }
 */
export function buildQueryParams({ sort, filters, pagination }) {
  const params = {}

  if (sort?.key && sort.order) {
    params._sort = sort.key
    params._order = sort.order
  }

  if (filters) {
    for (const [field, value] of Object.entries(filters)) {
      if (value) params[`${field}_like`] = value
    }
  }

  if (pagination) {
    params._page = pagination.page
    params._limit = pagination.pageSize
  }

  return params
}
