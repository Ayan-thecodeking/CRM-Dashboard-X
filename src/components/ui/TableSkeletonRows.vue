<script setup>
defineProps({
  columns: { type: Number, default: 6 },
  rows: { type: Number, default: 8 },
})
</script>

<template>
  <tr v-for="row in rows" :key="row">
    <td v-for="col in columns" :key="col" class="px-4 py-3">
      <div class="h-3.5 w-full max-w-[120px] animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
    </td>
  </tr>
</template>
