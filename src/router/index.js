import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/workspace',
    },
    {
      path: '/',
      component: () => import('@/layouts/DashboardLayout.vue'),
      children: [
        {
          path: 'workspace',
          component: () => import('@/pages/workspace/WorkspacePage.vue'),
          redirect: { name: 'workspace-summary' },
          children: [
            {
              path: 'summary',
              name: 'workspace-summary',
              component: () => import('@/pages/workspace/WorkspaceSummary.vue'),
              meta: { title: 'My Workspace' },
            },
            {
              path: 'deals',
              name: 'workspace-deals',
              component: () => import('@/pages/workspace/WorkspaceDeals.vue'),
              meta: { title: 'Deals' },
            },
          ],
        },
        {
          path: 'partners',
          redirect: '/partners/ibs',
          children: [
            {
              path: 'ibs',
              name: 'partners-ibs',
              component: () => import('@/pages/partners/PartnersIbs.vue'),
              meta: { title: 'IBs' },
            },
          ],
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/pages/NotFound.vue'),
    },
  ],
})

export default router
