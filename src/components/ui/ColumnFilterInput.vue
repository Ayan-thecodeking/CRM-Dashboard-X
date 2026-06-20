<script setup>
import { ref, watch } from 'vue'
import { Search } from 'lucide-vue-next'
import { useDebounceFn } from '@vueuse/core'

const props = defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Filter...' },
})

const emit = defineEmits(['update:modelValue'])

const localValue = ref(props.modelValue)

const emitDebounced = useDebounceFn((value) => {
  emit('update:modelValue', value)
}, 500)

watch(localValue, (value) => emitDebounced(value))

// keep in sync if parent resets filters externally
watch(
  () => props.modelValue,
  (value) => {
    if (value !== localValue.value) localValue.value = value
  }
)
</script>

<template>
  <div class="relative">
    <Search :size="13" class="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-slate-400" />
    <input
      v-model="localValue"
      type="text"
      :placeholder="placeholder"
      class="w-full rounded-md border border-slate-200 bg-slate-50 py-1 pl-7 pr-2 text-xs text-slate-700 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:focus:bg-slate-800"
    />
  </div>
</template>
