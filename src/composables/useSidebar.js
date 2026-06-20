import { ref } from 'vue'
import { useStorage } from '@vueuse/core'

// desktop collapse is persisted, mobile drawer is always ephemeral
const isCollapsed = useStorage('sidebar-collapsed', false)
const isMobileOpen = ref(false)

export function useSidebar() {
  function toggleCollapsed() {
    isCollapsed.value = !isCollapsed.value
  }

  function openMobile() {
    isMobileOpen.value = true
  }

  function closeMobile() {
    isMobileOpen.value = false
  }

  return {
    isCollapsed,
    isMobileOpen,
    toggleCollapsed,
    openMobile,
    closeMobile,
  }
}
