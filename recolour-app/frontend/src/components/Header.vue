<template>
  <header class="header">
    <div class="header-content">
      <h1 class="page-title">{{ pageTitle }}</h1>
      <div class="header-actions">
        <button @click="handleLogout" class="btn btn-outline btn-sm">
          Logout
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const pageTitle = computed(() => {
  const titles = {
    'Dashboard': 'Dashboard',
    'TicketQueue': 'Ticket Queue',
    'NewTicket': 'Create New Ticket',
    'ApprovedLibrary': 'Approved Library',
    'Partners': 'Partner Overview'
  };
  return titles[route.name] || 'Recolour Management';
});

const handleLogout = () => {
  authStore.logout();
  router.push('/login');
};
</script>

<style scoped>
.header {
  background-color: white;
  border-bottom: 1px solid var(--border-color);
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 50;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  color: var(--text-primary);
}

.header-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

@media (max-width: 768px) {
  .header-content {
    padding: 16px;
  }

  .page-title {
    font-size: 20px;
  }
}
</style>
