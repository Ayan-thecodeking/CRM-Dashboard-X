<script setup></script>

<template>
  <div class="flex w-72 shrink-0 flex-col gap-2 rounded-xl bg-slate-100 p-3 dark:bg-slate-900/60">
    <div class="mb-1 h-4 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
    <div v-for="n in 3" :key="n" class="h-16 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
  </div>
</template>
