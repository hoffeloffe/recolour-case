<template>
  <div class="partners">
    <div class="partners-header">
      <h2>Partner Overview</h2>
      <p>Manage and monitor partner performance</p>
    </div>

    <div v-if="loading" class="loading">Loading partners...</div>

    <template v-else>
      <!-- Partner Stats Overview -->
      <div class="stats-grid">
        <div class="stat-card card">
          <div class="stat-icon"></div>
          <div class="stat-content">
            <div class="stat-value">{{ partners.length }}</div>
            <div class="stat-label">Total Partners</div>
          </div>
        </div>

        <div class="stat-card card">
          <div class="stat-icon"></div>
          <div class="stat-content">
            <div class="stat-value">{{ activePartners }}</div>
            <div class="stat-label">Active Partners</div>
          </div>
        </div>

        <div class="stat-card card">
          <div class="stat-icon"></div>
          <div class="stat-content">
            <div class="stat-value">{{ totalAssignedTickets }}</div>
            <div class="stat-label">Assigned Tickets</div>
          </div>
        </div>

        <div class="stat-card card">
          <div class="stat-icon"></div>
          <div class="stat-content">
            <div class="stat-value">{{ averageRating.toFixed(1) }}</div>
            <div class="stat-label">Avg Rating</div>
          </div>
        </div>
      </div>

      <!-- Partners List -->
      <div class="partners-grid">
        <div v-for="partner in partners" :key="partner.id" class="partner-card card">
          <div class="partner-header">
            <div class="partner-name">{{ partner.name }}</div>
            <div class="partner-status" :class="partner.status">
              {{ partner.status }}
            </div>
          </div>

          <div class="partner-body">
            <div class="partner-specialty">
              <strong>Specialty:</strong> {{ partner.specialty }}
            </div>
            
            <div class="partner-info">
              <div class="info-item">
                <strong>Turnaround:</strong> {{ partner.turnaroundTime }}
              </div>
              <div class="info-item">
                <strong>Rating:</strong> {{ partner.rating }} / 5.0
              </div>
            </div>

            <div class="partner-rating">
              <div class="rating-stars">
                <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= partner.rating }">
                  ★
                </span>
              </div>
            </div>
          </div>

          <div class="partner-stats">
            <div class="partner-stat-item">
              <div class="stat-number">{{ partnerStats[partner.id]?.totalTickets || 0 }}</div>
              <div class="stat-name">Total</div>
            </div>
            <div class="partner-stat-item">
              <div class="stat-number">{{ partnerStats[partner.id]?.pending || 0 }}</div>
              <div class="stat-name">Pending</div>
            </div>
            <div class="partner-stat-item">
              <div class="stat-number">{{ partnerStats[partner.id]?.inProgress || 0 }}</div>
              <div class="stat-name">In Progress</div>
            </div>
            <div class="partner-stat-item">
              <div class="stat-number">{{ partnerStats[partner.id]?.completed || 0 }}</div>
              <div class="stat-name">Completed</div>
            </div>
          </div>

          <div class="partner-actions">
            <button @click="viewPartnerDetails(partner)" class="btn btn-primary btn-sm">
              View Details
            </button>
            <button @click="assignTicket(partner)" class="btn btn-secondary btn-sm">
              Assign Ticket
            </button>
          </div>
        </div>
      </div>
    </template>

    <!-- Partner Details Modal -->
    <div v-if="selectedPartner" class="modal-overlay" @click="closeDetails">
      <div class="modal-content card" @click.stop>
        <h3>{{ selectedPartner.name }}</h3>
        
        <div class="modal-sections">
          <div class="modal-section">
            <h4>Partner Information</h4>
            <div class="detail-row">
              <strong>ID:</strong>
              <span>{{ selectedPartner.id }}</span>
            </div>
            <div class="detail-row">
              <strong>Specialty:</strong>
              <span>{{ selectedPartner.specialty }}</span>
            </div>
            <div class="detail-row">
              <strong>Status:</strong>
              <span class="partner-status" :class="selectedPartner.status">
                {{ selectedPartner.status }}
              </span>
            </div>
            <div class="detail-row">
              <strong>Rating:</strong>
              <span>{{ selectedPartner.rating }} / 5.0</span>
            </div>
            <div class="detail-row">
              <strong>Turnaround Time:</strong>
              <span>{{ selectedPartner.turnaroundTime }}</span>
            </div>
          </div>

          <div class="modal-section">
            <h4>Performance Statistics</h4>
            <div class="stats-list">
              <div class="stats-list-item">
                <span>Total Tickets:</span>
                <strong>{{ partnerStats[selectedPartner.id]?.totalTickets || 0 }}</strong>
              </div>
              <div class="stats-list-item">
                <span>Pending:</span>
                <strong>{{ partnerStats[selectedPartner.id]?.pending || 0 }}</strong>
              </div>
              <div class="stats-list-item">
                <span>In Progress:</span>
                <strong>{{ partnerStats[selectedPartner.id]?.inProgress || 0 }}</strong>
              </div>
              <div class="stats-list-item">
                <span>Completed:</span>
                <strong>{{ partnerStats[selectedPartner.id]?.completed || 0 }}</strong>
              </div>
            </div>
          </div>
        </div>

        <div class="modal-actions">
          <button @click="closeDetails" class="btn btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { partnerAPI } from '../api';
import { useTicketStore } from '../stores/tickets';

const router = useRouter();
const ticketStore = useTicketStore();

const partners = ref([]);
const partnerStats = ref({});
const loading = ref(true);
const selectedPartner = ref(null);

const activePartners = computed(() => {
  return partners.value.filter(p => p.status === 'active').length;
});

const totalAssignedTickets = computed(() => {
  return Object.values(partnerStats.value).reduce((sum, stats) => sum + (stats.totalTickets || 0), 0);
});

const averageRating = computed(() => {
  if (partners.value.length === 0) return 0;
  const sum = partners.value.reduce((acc, p) => acc + p.rating, 0);
  return sum / partners.value.length;
});

const fetchPartners = async () => {
  loading.value = true;
  try {
    const response = await partnerAPI.getAll();
    partners.value = response.data;

    // Fetch stats for each partner
    for (const partner of partners.value) {
      try {
        const statsResponse = await partnerAPI.getStats(partner.id);
        partnerStats.value[partner.id] = statsResponse.data;
      } catch (error) {
        console.error(`Error fetching stats for partner ${partner.id}:`, error);
      }
    }
  } catch (error) {
    console.error('Error fetching partners:', error);
  } finally {
    loading.value = false;
  }
};

const viewPartnerDetails = (partner) => {
  selectedPartner.value = partner;
};

const closeDetails = () => {
  selectedPartner.value = null;
};

const assignTicket = (partner) => {
  // Navigate to ticket queue with partner filter
  router.push(`/tickets?partnerId=${partner.id}`);
};

onMounted(() => {
  fetchPartners();
});
</script>

<style scoped>
.partners {
  max-width: 1400px;
  margin: 0 auto;
}

.partners-header {
  margin-bottom: 32px;
}

.partners-header h2 {
  margin: 0 0 4px 0;
  font-size: 24px;
  font-weight: 700;
}

.partners-header p {
  margin: 0;
  color: var(--text-secondary);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
}

.stat-icon {
  font-size: 36px;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
  border-radius: 12px;
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: var(--text-secondary);
}

.partners-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
}

.partner-card {
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;
}

.partner-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

.partner-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--border-color);
}

.partner-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
}

.partner-status {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.partner-status.active {
  background-color: #d1fae5;
  color: #065f46;
}

.partner-body {
  flex: 1;
  margin-bottom: 16px;
}

.partner-specialty {
  margin-bottom: 12px;
  font-size: 14px;
}

.partner-specialty strong {
  color: var(--text-secondary);
}

.partner-info {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
}

.info-icon {
  font-size: 16px;
}

.partner-rating {
  margin: 12px 0;
}

.rating-stars {
  display: flex;
  gap: 4px;
}

.star {
  font-size: 20px;
  color: #e5e7eb;
}

.star.filled {
  color: #fbbf24;
}

.partner-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
  margin-bottom: 16px;
  padding: 16px;
  background-color: var(--bg-color);
  border-radius: 8px;
}

.partner-stat-item {
  text-align: center;
}

.partner-stat-item .stat-number {
  font-size: 20px;
  font-weight: 700;
  color: var(--primary-color);
}

.partner-stat-item .stat-name {
  font-size: 11px;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.partner-actions {
  display: flex;
  gap: 8px;
}

.partner-actions button {
  flex: 1;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  max-width: 700px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin: 0 0 24px 0;
  font-size: 24px;
  color: var(--primary-color);
}

.modal-sections {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 24px;
}

.modal-section h4 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background-color: var(--bg-color);
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 8px;
}

.detail-row strong {
  color: var(--text-secondary);
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stats-list-item {
  display: flex;
  justify-content: space-between;
  padding: 12px;
  background-color: var(--bg-color);
  border-radius: 6px;
  font-size: 14px;
}

.stats-list-item strong {
  color: var(--primary-color);
  font-size: 16px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .partners-grid {
    grid-template-columns: 1fr;
  }

  .partner-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
