<template>
  <div class="dashboard">
    <div v-if="loading" class="loading">Loading dashboard...</div>

    <template v-else>
      <!-- KPI Cards -->
      <div class="kpi-grid">
        <div class="kpi-card card" @click="goToStatus('pending')">
          <div class="kpi-icon pending"></div>
          <div class="kpi-content">
            <div class="kpi-value">{{ stats.pending }}</div>
            <div class="kpi-label">Pending Tickets</div>
          </div>
        </div>

        <div class="kpi-card card" @click="goToStatus('in_progress')">
          <div class="kpi-icon progress"></div>
          <div class="kpi-content">
            <div class="kpi-value">{{ stats.inProgress + stats.sent }}</div>
            <div class="kpi-label">In Progress</div>
          </div>
        </div>

        <div class="kpi-card card" @click="goToStatus('completed')">
          <div class="kpi-icon completed"></div>
          <div class="kpi-content">
            <div class="kpi-value">{{ stats.awaitingApproval }}</div>
            <div class="kpi-label">Awaiting Approval</div>
          </div>
        </div>

        <div class="kpi-card card" @click="router.push('/approved')">
          <div class="kpi-icon approved"></div>
          <div class="kpi-content">
            <div class="kpi-value">{{ stats.approved }}</div>
            <div class="kpi-label">Approved Photos</div>
          </div>
        </div>
      </div>

      <!-- Priority Breakdown -->
      <div class="dashboard-section">
        <h2 class="section-title">Priority Breakdown</h2>
        <div class="priority-grid">
          <div class="priority-card card" @click="goToPriority('high')">
            <div class="priority-header">
              <span class="badge badge-high">High</span>
              <span class="priority-count">{{ stats.highPriority }}</span>
            </div>
            <div class="priority-bar">
              <div class="priority-fill high" :style="{ width: priorityPercentage('high') + '%' }"></div>
            </div>
          </div>

          <div class="priority-card card" @click="goToPriority('medium')">
            <div class="priority-header">
              <span class="badge badge-medium">Medium</span>
              <span class="priority-count">{{ stats.mediumPriority }}</span>
            </div>
            <div class="priority-bar">
              <div class="priority-fill medium" :style="{ width: priorityPercentage('medium') + '%' }"></div>
            </div>
          </div>

          <div class="priority-card card" @click="goToPriority('low')">
            <div class="priority-header">
              <span class="badge badge-low">Low</span>
              <span class="priority-count">{{ stats.lowPriority }}</span>
            </div>
            <div class="priority-bar">
              <div class="priority-fill low" :style="{ width: priorityPercentage('low') + '%' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="dashboard-section">
        <h2 class="section-title">Recent Tickets</h2>
        <div class="card">
          <div class="recent-tickets">
            <div 
              v-for="ticket in stats.recentTickets" 
              :key="ticket.id" 
              class="recent-ticket-item"
              @click="goToTicket(ticket.id)"
            >
              <div class="ticket-info">
                <div class="ticket-id">{{ ticket.id }}</div>
                <div class="ticket-details">
                  <span>{{ ticket.photoId }}</span>
                  <span class="separator">•</span>
                  <span>{{ ticket.colorChanges }}</span>
                </div>
              </div>
              <span class="badge" :class="`badge-${ticket.status}`">{{ ticket.status }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="dashboard-section">
        <h2 class="section-title">Quick Actions</h2>
        <div class="action-grid">
          <router-link to="/tickets/new" class="action-card card">
            <div class="action-icon">+</div>
            <div class="action-label">Create New Ticket</div>
          </router-link>

          <router-link to="/tickets?status=pending" class="action-card card">
            <div class="action-icon"></div>
            <div class="action-label">View Pending</div>
          </router-link>

          <router-link v-if="authStore.isManager" to="/tickets?status=completed" class="action-card card">
            <div class="action-icon"></div>
            <div class="action-label">Review Completed</div>
          </router-link>

          <router-link to="/approved" class="action-card card">
            <div class="action-icon"></div>
            <div class="action-label">View Approved</div>
          </router-link>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { statsAPI } from '../api';
import { useAuthStore } from '../stores/auth';

const authStore = useAuthStore();
const router = useRouter();
const loading = ref(true);
const stats = ref({
  totalTickets: 0,
  pending: 0,
  sent: 0,
  inProgress: 0,
  completed: 0,
  approved: 0,
  rejected: 0,
  awaitingApproval: 0,
  approvedPhotos: 0,
  totalPartners: 0,
  activePartners: 0,
  highPriority: 0,
  mediumPriority: 0,
  lowPriority: 0,
  recentTickets: []
});

const totalPriorityTickets = computed(() => {
  return stats.value.highPriority + stats.value.mediumPriority + stats.value.lowPriority;
});

const priorityPercentage = (priority) => {
  const total = totalPriorityTickets.value;
  if (total === 0) return 0;
  
  const counts = {
    high: stats.value.highPriority,
    medium: stats.value.mediumPriority,
    low: stats.value.lowPriority
  };
  
  return (counts[priority] / total) * 100;
};

const goToTicket = (ticketId) => {
  router.push({
    path: '/tickets',
    query: { search: ticketId }
  });
};

const goToStatus = (status) => {
  router.push({
    path: '/tickets',
    query: { status: status }
  });
};

const goToPriority = (priority) => {
  router.push({
    path: '/tickets',
    query: { priority: priority }
  });
};

const fetchStats = async () => {
  loading.value = true;
  try {
    const response = await statsAPI.getDashboard();
    stats.value = response.data;
  } catch (error) {
    console.error('Error fetching stats:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchStats();
});
</script>

<style scoped>
.dashboard {
  max-width: 1400px;
  margin: 0 auto;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.kpi-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.kpi-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.kpi-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}

.kpi-icon.pending {
  background: linear-gradient(135deg, #fef3c7, #fde68a);
}

.kpi-icon.progress {
  background: linear-gradient(135deg, #dbeafe, #93c5fd);
}

.kpi-icon.completed {
  background: linear-gradient(135deg, #d1fae5, #6ee7b7);
}

.kpi-icon.approved {
  background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
}

.kpi-content {
  flex: 1;
}

.kpi-value {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
  margin-bottom: 4px;
}

.kpi-label {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.dashboard-section {
  margin-bottom: 32px;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.priority-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.priority-card {
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.priority-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.priority-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.priority-count {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
}

.priority-bar {
  height: 8px;
  background-color: var(--border-color);
  border-radius: 4px;
  overflow: hidden;
}

.priority-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.priority-fill.high {
  background: linear-gradient(90deg, #ef4444, #dc2626);
}

.priority-fill.medium {
  background: linear-gradient(90deg, #f59e0b, #d97706);
}

.priority-fill.low {
  background: linear-gradient(90deg, #3b82f6, #2563eb);
}

.recent-tickets {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.recent-ticket-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background-color: var(--bg-color);
  border-radius: 8px;
  transition: all 0.2s;
  cursor: pointer;
}

.recent-ticket-item:hover {
  background-color: #e2e8f0;
  transform: translateX(4px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.ticket-info {
  flex: 1;
}

.ticket-id {
  font-weight: 600;
  color: var(--primary-color);
  margin-bottom: 4px;
}

.ticket-details {
  font-size: 13px;
  color: var(--text-secondary);
}

.separator {
  margin: 0 8px;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.action-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px 16px;
  text-decoration: none;
  transition: all 0.2s;
  cursor: pointer;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
  background: linear-gradient(135deg, #f8fafc, #e2e8f0);
}

.action-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.action-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  text-align: center;
}

@media (max-width: 768px) {
  .kpi-grid,
  .priority-grid,
  .action-grid {
    grid-template-columns: 1fr;
  }
}
</style>
