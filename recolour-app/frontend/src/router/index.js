import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    name: 'Dashboard',
    component: () => import('../views/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets',
    name: 'TicketQueue',
    component: () => import('../views/TicketQueue.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets/new',
    name: 'NewTicket',
    component: () => import('../views/NewTicket.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/tickets/edit/:id',
    name: 'EditTicket',
    component: () => import('../views/EditTicket.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/approved',
    name: 'ApprovedLibrary',
    component: () => import('../views/ApprovedLibrary.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/partners',
    name: 'Partners',
    component: () => import('../views/Partners.vue'),
    meta: { requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login');
  } else if (to.path === '/login' && authStore.isAuthenticated) {
    next('/');
  } else {
    next();
  }
});

export default router;
