import { watch } from 'vue'
import { useStorage, usePreferredDark } from '@vueuse/core'

const prefersDark = usePreferredDark()
const isDark = useStorage('theme-dark', prefersDark.value)

// keep the <html> class in sync any time isDark changes, including on load
watch(
  isDark,
  (value) => {
    document.documentElement.classList.toggle('dark', value)
  },
  { immediate: true }
)

export function useTheme() {
  function toggleTheme() {
    isDark.value = !isDark.value
  }

  return {
    isDark,
    toggleTheme,
  }
}
