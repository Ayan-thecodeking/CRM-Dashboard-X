<script setup>
import { onMounted, onUnmounted } from 'vue'
import { X } from 'lucide-vue-next'

defineProps({
  title: { type: String, required: true },
})

const emit = defineEmits(['close'])

function handleKeydown(event) {
  if (event.key === 'Escape') emit('close')
}

onMounted(() => document.addEventListener('keydown', handleKeydown))
onUnmounted(() => document.removeEventListener('keydown', handleKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-150"
      leave-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-slate-900/50" @click="emit('close')" />

        <Transition
          appear
          enter-active-class="transition-all duration-150"
          enter-from-class="opacity-0 scale-95"
        >
          <div class="relative w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900">
            <div class="mb-4 flex items-center justify-between">
              <h2 class="text-base font-semibold text-slate-900 dark:text-white">{{ title }}</h2>
              <button
                type="button"
                class="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label="Close dialog"
                @click="emit('close')"
              >
                <X :size="18" />
              </button>
            </div>

            <slot />
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>
