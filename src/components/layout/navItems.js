import { LayoutDashboard, Users } from 'lucide-vue-next'

export const navItems = [
  {
    label: 'My Workspace',
    icon: LayoutDashboard,
    to: '/workspace',
  },
  {
    label: 'Partners',
    icon: Users,
    children: [{ label: 'IBs', to: '/partners/ibs' }],
  },
]
