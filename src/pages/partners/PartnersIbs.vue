<script setup>
import { onMounted } from 'vue'
import { useIbsStore } from '@/stores/ibs'
import SortableHeader from '@/components/ui/SortableHeader.vue'
import ColumnFilterInput from '@/components/ui/ColumnFilterInput.vue'
import TablePagination from '@/components/ui/TablePagination.vue'
import TableSkeletonRows from '@/components/ui/TableSkeletonRows.vue'

const ibsStore = useIbsStore()

const columns = [
  { key: 'id', label: 'ID', sortable: false, filterable: false },
  { key: 'username', label: 'Username', sortable: true, filterable: true },
  { key: 'email', label: 'Email', sortable: true, filterable: true },
  { key: 'first_name', label: 'First Name', sortable: true, filterable: true },
  { key: 'last_name', label: 'Last Name', sortable: true, filterable: true },
  { key: 'state', label: 'State', sortable: true, filterable: true },
]

onMounted(() => {
  ibsStore.fetchIbs()
})
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead class="border-b border-slate-200 dark:border-slate-800">
          <tr>
            <th v-for="col in columns" :key="col.key" class="px-4 py-3 text-left">
              <SortableHeader
                v-if="col.sortable"
                :label="col.label"
                :sort-key="col.key"
                :current-sort="ibsStore.sort"
                @sort="ibsStore.toggleSort"
              />
              <span v-else class="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                {{ col.label }}
              </span>
            </th>
          </tr>
          <tr class="border-t border-slate-100 dark:border-slate-800/60">
            <th v-for="col in columns" :key="col.key" class="px-4 pb-3">
              <ColumnFilterInput
                v-if="col.filterable"
                :model-value="ibsStore.filters[col.key]"
                :placeholder="`Search ${col.label.toLowerCase()}`"
                @update:model-value="(value) => ibsStore.setFilter(col.key, value)"
              />
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-slate-100 dark:divide-slate-800/60">
          <TableSkeletonRows v-if="ibsStore.isLoading" :columns="columns.length" />

          <tr v-else-if="ibsStore.ibs.length === 0">
            <td :colspan="columns.length" class="px-4 py-12 text-center text-sm text-slate-400">
              No partners match your filters.
            </td>
          </tr>

          <template v-else>
            <tr
              v-for="ib in ibsStore.ibs"
              :key="ib.id"
              class="text-sm text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/40"
            >
              <td class="px-4 py-3 text-slate-400">{{ ib.id }}</td>
              <td class="px-4 py-3 font-medium text-slate-900 dark:text-white">{{ ib.username }}</td>
              <td class="px-4 py-3">{{ ib.email }}</td>
              <td class="px-4 py-3">{{ ib.first_name }}</td>
              <td class="px-4 py-3">{{ ib.last_name }}</td>
              <td class="px-4 py-3">{{ ib.state }}</td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <p v-if="ibsStore.error" class="px-4 py-3 text-sm text-red-600 dark:text-red-400">
      {{ ibsStore.error }}
    </p>

    <TablePagination
      :page="ibsStore.page"
      :total-pages="ibsStore.totalPages"
      :total="ibsStore.total"
      :page-size="ibsStore.pageSize"
      :page-sizes="ibsStore.pageSizes"
      @update:page="ibsStore.setPage"
      @update:page-size="ibsStore.setPageSize"
    />
  </div>
</template>
