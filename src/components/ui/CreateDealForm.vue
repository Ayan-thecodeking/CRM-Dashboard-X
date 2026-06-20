<script setup>
import { reactive, ref } from 'vue'

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  title: '',
  value: '',
})

const errors = ref({})
const isSubmitting = ref(false)

function validate() {
  const next = {}
  if (!form.title.trim()) next.title = 'Title is required'
  if (!form.value || Number(form.value) <= 0) next.value = 'Enter a value greater than 0'
  errors.value = next
  return Object.keys(next).length === 0
}

async function handleSubmit() {
  if (!validate()) return
  isSubmitting.value = true
  try {
    await emit('submit', { title: form.title.trim(), value: Number(form.value) })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <div>
      <label for="deal-title" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Title
      </label>
      <input
        id="deal-title"
        v-model="form.title"
        type="text"
        placeholder="e.g. Jane Cooper"
        class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
      <p v-if="errors.title" class="mt-1 text-xs text-red-600 dark:text-red-400">{{ errors.title }}</p>
    </div>

    <div>
      <label for="deal-value" class="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
        Value (USD)
      </label>
      <input
        id="deal-value"
        v-model="form.value"
        type="number"
        min="0"
        placeholder="5000"
        class="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
      />
      <p v-if="errors.value" class="mt-1 text-xs text-red-600 dark:text-red-400">{{ errors.value }}</p>
    </div>

    <div class="flex justify-end gap-2 pt-2">
      <button
        type="button"
        class="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        @click="emit('cancel')"
      >
        Cancel
      </button>
      <button
        type="submit"
        :disabled="isSubmitting"
        class="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
      >
        {{ isSubmitting ? 'Creating...' : 'Create Deal' }}
      </button>
    </div>
  </form>
</template>
