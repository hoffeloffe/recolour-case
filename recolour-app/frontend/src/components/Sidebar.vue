<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h2 class="logo">Recolour</h2>
    </div>

    <nav class="sidebar-nav">
      <router-link to="/" class="nav-item" active-class="active">
        <span>Dashboard</span>
      </router-link>

      <router-link to="/tickets" class="nav-item" active-class="active">
        <span>Ticket Queue</span>
        <span v-if="pendingCount > 0" class="badge-count">{{ pendingCount }}</span>
      </router-link>

      <router-link to="/tickets/new" class="nav-item" active-class="active">
        <span>New Ticket</span>
      </router-link>

      <router-link to="/approved" class="nav-item" active-class="active">
        <span>Approved Library</span>
      </router-link>

      <router-link to="/partners" class="nav-item" active-class="active">
        <span>Partners</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <div class="user-info">
        <div class="user-avatar">{{ authStore.fullName[0] || 'U' }}</div>
        <div class="user-details">
          <div class="user-name">{{ authStore.fullName }}</div>
          <div class="user-role">{{ authStore.user?.role }}</div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useTicketStore } from '../stores/tickets';

const authStore = useAuthStore();
const ticketStore = useTicketStore();

const pendingCount = computed(() => ticketStore.pendingTickets.length);

onMounted(() => {
  ticketStore.fetchTickets();
});
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  width: 260px;
  height: 100vh;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  color: white;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-lg);
  z-index: 100;
}

.sidebar-header {
  padding: 24px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.sidebar-nav {
  flex: 1;
  padding: 20px 0;
  overflow-y: auto;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.2s;
  position: relative;
  font-weight: 500;
  font-size: 15px;
}

.nav-item:hover {
  background-color: rgba(255, 255, 255, 0.05);
  color: white;
}

.nav-item.active {
  background-color: rgba(99, 102, 241, 0.2);
  color: white;
  border-left: 3px solid #6366f1;
}

.badge-count {
  margin-left: auto;
  background-color: #ef4444;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.sidebar-footer {
  padding: 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 18px;
}

.user-details {
  flex: 1;
}

.user-name {
  font-weight: 600;
  font-size: 14px;
}

.user-role {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  text-transform: capitalize;
}

@media (max-width: 768px) {
  .sidebar {
    width: 70px;
  }

  .sidebar-header,
  .sidebar-nav,
  .sidebar-footer {
    padding: 16px 12px;
  }

  .logo,
  .nav-item span:not(.icon),
  .user-details {
    display: none;
  }

  .nav-item {
    justify-content: center;
  }

  .badge-count {
    position: absolute;
    top: 8px;
    right: 8px;
  }
}
</style>
