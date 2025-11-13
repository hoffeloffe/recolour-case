<template>
  <div class="ticket-queue">
    <!-- Filters -->
    <div class="filters card">
      <div class="filter-group">
        <label>Status</label>
        <select v-model="filters.status" @change="applyFilters">
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="sent">Sent</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div class="filter-group">
        <label>Priority</label>
        <select v-model="filters.priority" @change="applyFilters">
          <option value="all">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div class="filter-group">
        <label>Partner</label>
        <select v-model="filters.partnerId" @change="applyFilters">
          <option value="all">All Partners</option>
          <option v-for="partner in ticketStore.partners" :key="partner.id" :value="partner.id">
            {{ partner.name }}
          </option>
        </select>
      </div>

      <div class="filter-group search-group">
        <label>Search</label>
        <input
          v-model="filters.search"
          @input="applyFilters"
          type="text"
          placeholder="Search tickets..."
        />
      </div>

      <button @click="resetFilters" class="btn btn-secondary btn-sm">
        Reset Filters
      </button>
    </div>

    <!-- Tickets List -->
    <div v-if="ticketStore.loading" class="loading">Loading tickets...</div>

    <div v-else-if="ticketStore.tickets.length === 0" class="empty-state card">
      <h3>No tickets found</h3>
      <p>Try adjusting your filters or create a new ticket</p>
      <router-link to="/tickets/new" class="btn btn-primary">
        Create New Ticket
      </router-link>
    </div>

    <!-- Table Header -->
    <div v-else class="table-container">
      <div class="table-header">
        <div class="th th-thumb"></div>
        <div class="th th-id">ID</div>
        <div class="th th-photo">Photo</div>
        <div class="th th-style">Style</div>
        <div class="th th-status">Status</div>
        <div class="th th-partner">Partner</div>
        <div class="th th-date">Due Date</div>
        <div class="th th-actions">Actions</div>
      </div>

      <!-- Table Rows -->
      <div class="table-body">
        <div v-for="ticket in ticketStore.tickets" :key="ticket.id" class="table-row">
          
          <!-- Thumbnail -->
          <div class="td td-thumb">
            <div v-if="ticket.photoData?.imageUrl" class="thumb-img">
              <img :src="ticket.photoData.imageUrl" :alt="ticket.photoId" />
            </div>
            <div v-else class="thumb-empty"></div>
          </div>

          <!-- ID -->
          <div class="td td-id">
            <a 
              v-if="ticket.status === 'pending'"
              @click="editTicket(ticket.id)" 
              class="ticket-id-link"
              title="Click to edit"
            >
              {{ ticket.id }}
            </a>
            <span v-else class="ticket-id-text">{{ ticket.id }}</span>
          </div>

          <!-- Photo ID -->
          <div class="td td-photo">
            <span class="photo-text">{{ ticket.photoId }}</span>
          </div>

          <!-- Style -->
          <div class="td td-style">
            <span class="style-text">{{ ticket.colorChanges }}</span>
          </div>

          <!-- Status -->
          <div class="td td-status">
            <span class="badge" :class="`badge-${ticket.status}`">{{ formatStatus(ticket.status) }}</span>
          </div>

          <!-- Partner -->
          <div class="td td-partner">
            <span>{{ ticket.partnerName || '—' }}</span>
          </div>

          <!-- Due Date -->
          <div class="td td-date">
            <span>{{ formatDate(ticket.dueDate) }}</span>
          </div>

          <!-- Actions -->
          <div class="td td-actions">
            <div class="action-buttons">
            <!-- Pending -> Send + Delete -->
            <div v-if="ticket.status === 'pending'" class="action-group">
              <div class="split-button">
                <button
                  @click="openSendModal(ticket)"
                  class="btn btn-primary btn-sm split-left"
                >
                  Send
                </button>
                <button
                  @click="deleteTicket(ticket.id)"
                  class="btn btn-danger btn-sm split-right"
                >
                  Delete
                </button>
              </div>
            </div>

            <!-- Sent -> Mark In Progress -->
            <button
              v-if="ticket.status === 'sent'"
              @click="updateTicketStatus(ticket.id, 'in_progress')"
              class="btn btn-primary btn-sm"
            >
              Mark In Progress
            </button>

            <!-- In Progress -> Mark Completed -->
            <button
              v-if="ticket.status === 'in_progress'"
              @click="updateTicketStatus(ticket.id, 'completed')"
              class="btn btn-success btn-sm"
            >
              Mark Completed
            </button>

            <!-- Completed -> Approve/Reject (Manager only) -->
            <div v-if="ticket.status === 'completed' && authStore.isManager" class="split-button">
              <button
                @click="approveTicket(ticket.id)"
                class="btn btn-success btn-sm split-left"
              >
                Approve
              </button>
              <button
                @click="rejectTicket(ticket.id)"
                class="btn btn-danger btn-sm split-right"
              >
                Reject
              </button>
            </div>

            <!-- Rejected -> Delete only -->
            <button
              v-if="ticket.status === 'rejected'"
              @click="deleteTicket(ticket.id)"
              class="btn btn-danger btn-sm"
            >
              Delete
            </button>
            </div>
          </div>

        </div>
      </div>
    </div>

    <!-- Send to Partner Modal -->
    <div v-if="showSendModal" class="modal-overlay" @click="closeSendModal">
      <div class="modal-content card" @click.stop>
        <h3>Send Ticket to Partner</h3>
        <p>Select a partner to send ticket {{ selectedTicket?.id }}</p>

        <div class="input-group">
          <label>Partner</label>
          <select v-model="selectedPartnerId">
            <option value="">-- Select Partner --</option>
            <option v-for="partner in ticketStore.partners" :key="partner.id" :value="partner.id">
              {{ partner.name }} - {{ partner.specialty }} ({{ partner.turnaroundTime }})
            </option>
          </select>
        </div>

        <div class="modal-actions">
          <button @click="sendToPartner" class="btn btn-primary" :disabled="!selectedPartnerId">
            Send
          </button>
          <button @click="closeSendModal" class="btn btn-secondary">
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useTicketStore } from '../stores/tickets';
import { useAuthStore } from '../stores/auth';

const router = useRouter();
const route = useRoute();
const ticketStore = useTicketStore();
const authStore = useAuthStore();

const filters = reactive({
  status: 'all',
  priority: 'all',
  partnerId: 'all',
  search: ''
});

const showSendModal = ref(false);
const selectedTicket = ref(null);
const selectedPartnerId = ref('');

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });
};

const formatStatus = (status) => {
  return status.replace('_', ' ');
};

const applyFilters = () => {
  ticketStore.setFilters(filters);
};

const resetFilters = () => {
  filters.status = 'all';
  filters.priority = 'all';
  filters.partnerId = 'all';
  filters.search = '';
  ticketStore.resetFilters();
};

const openSendModal = (ticket) => {
  selectedTicket.value = ticket;
  showSendModal.value = true;
};

const closeSendModal = () => {
  showSendModal.value = false;
  selectedTicket.value = null;
  selectedPartnerId.value = '';
};

const sendToPartner = async () => {
  if (!selectedPartnerId.value) return;

  await ticketStore.updateTicket(selectedTicket.value.id, {
    status: 'sent',
    partnerId: selectedPartnerId.value
  });

  closeSendModal();
};

const updateTicketStatus = async (ticketId, status) => {
  await ticketStore.updateTicket(ticketId, { status });
};

const approveTicket = async (ticketId) => {
  await ticketStore.updateTicket(ticketId, {
    status: 'approved',
    approvedBy: authStore.username
  });
};

const rejectTicket = async (ticketId) => {
  const notes = prompt('Rejection reason:');
  if (notes) {
    await ticketStore.updateTicket(ticketId, {
      status: 'rejected',
      rejectedBy: authStore.username,
      notes
    });
  }
};

const editTicket = (ticketId) => {
  router.push(`/tickets/edit/${ticketId}`);
};

const deleteTicket = async (ticketId) => {
  if (confirm('Are you sure you want to delete this ticket?')) {
    await ticketStore.deleteTicket(ticketId);
  }
};

onMounted(async () => {
  // Check for query parameters in URL
  if (route.query.search) {
    filters.search = route.query.search;
  }
  if (route.query.status) {
    filters.status = route.query.status;
  }
  if (route.query.priority) {
    filters.priority = route.query.priority;
  }
  
  await ticketStore.fetchPartners();
  await ticketStore.fetchTickets();
  
  // Apply filters if provided
  if (route.query.search || route.query.status || route.query.priority) {
    applyFilters();
  }
});
</script>

<style scoped>
.ticket-queue {
  max-width: 1400px;
  margin: 0 auto;
}

.filters {
  display: flex;
  gap: 16px;
  align-items: flex-end;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.filter-group {
  flex: 1;
  min-width: 150px;
}

.search-group {
  flex: 2;
}

.filter-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  font-size: 14px;
}

.filter-group select,
.filter-group input {
  width: 100%;
  padding: 8px 12px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
}

.empty-state {
  text-align: center;
  padding: 64px 32px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state h3 {
  margin: 0 0 8px 0;
  font-size: 24px;
}

.empty-state p {
  margin: 0 0 24px 0;
  color: var(--text-secondary);
}

/* Clean Professional Table */
.table-container {
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border-color);
}

.table-header {
  display: grid;
  grid-template-columns: 56px 100px 180px 1fr 120px 150px 100px 280px;
  gap: 16px;
  padding: 12px 20px;
  background-color: var(--bg-color);
  position: relative;
  box-shadow: inset 4px 0 6px -4px rgba(0, 0, 0, 0.15);
}

.table-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 8px;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.08), transparent);
  pointer-events: none;
  z-index: 1;
}

.table-header::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  width: 8px;
  background: linear-gradient(to left, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
  z-index: 1;
}

.th {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.table-body {
  background-color: white;
  position: relative;
  box-shadow: inset 4px 0 6px -4px rgba(0, 0, 0, 0.15);
}

.table-body::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 8px;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.08), transparent);
  pointer-events: none;
  z-index: 1;
}

.table-body::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  width: 8px;
  background: linear-gradient(to left, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
  z-index: 1;
}

.table-row {
  display: grid;
  grid-template-columns: 56px 100px 180px 1fr 120px 150px 100px 280px;
  gap: 16px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  transition: background-color 0.15s ease;
  align-items: center;
}

.table-row:first-child {
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.table-row:hover {
  background-color: #f8fafc;
}

.table-row:last-child {
  border-bottom: none;
}

.td {
  display: flex;
  align-items: center;
}

/* Thumbnail Column */
.td-thumb {
  justify-content: center;
}

.thumb-img {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid var(--border-color);
}

.thumb-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumb-empty {
  width: 48px;
  height: 48px;
  border-radius: 6px;
  background-color: var(--bg-color);
  border: 1px solid var(--border-color);
}

/* ID Column */
.ticket-id-text {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-color);
}

.ticket-id-link {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-color);
  cursor: pointer;
  text-decoration: none;
  border-bottom: 1px dashed var(--primary-color);
  transition: all 0.2s ease;
}

.ticket-id-link:hover {
  color: var(--primary-dark);
  border-bottom-style: solid;
  transform: translateY(-1px);
}

.ticket-id-text, .ticket-id-link {
  font-family: 'Courier New', monospace;
}

/* Photo Column */
.photo-text {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
}

/* Style Column */
.style-text {
  font-size: 13px;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Actions */
.action-buttons {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  width: 100%;
}

.action-buttons > button,
.action-buttons > .split-button {
  width: 100%;
}

.action-group {
  display: flex;
  gap: 8px;
  flex-direction: column;
  width: 100%;
}

.action-group > button {
  width: 100%;
}

/* Split Button */
.split-button {
  display: flex;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.split-button:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.split-button button {
  flex: 1;
  margin: 0 !important;
  border-radius: 0 !important;
  position: relative;
}

.split-button button::after {
  content: '';
  position: absolute;
  right: 0;
  top: 20%;
  bottom: 20%;
  width: 1px;
  background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.4), transparent);
}

.split-button button:last-child::after {
  display: none;
}

.split-button .split-left {
  border-radius: 8px 0 0 8px !important;
}

.split-button .split-right {
  border-radius: 0 8px 8px 0 !important;
}

.split-button button:hover {
  z-index: 1;
  filter: brightness(1.1);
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
  max-width: 500px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  animation: fadeIn 0.2s ease;
}

.modal-content h3 {
  margin: 0 0 8px 0;
  font-size: 20px;
}

.modal-content p {
  margin: 0 0 20px 0;
  color: var(--text-secondary);
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
}

@media (max-width: 1200px) {
  .table-header,
  .table-row {
    grid-template-columns: 48px 90px 150px 1fr 110px 130px 90px 240px;
    gap: 12px;
    padding: 12px 16px;
  }
}

@media (max-width: 768px) {
  .filters {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-group {
    min-width: auto;
  }

  .table-container {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .table-header {
    display: none;
  }

  .table-row {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 16px;
    align-items: stretch;
  }

  .td {
    justify-content: space-between;
  }

  .td::before {
    content: attr(data-label);
    font-weight: 600;
    color: var(--text-secondary);
    font-size: 12px;
    text-transform: uppercase;
  }

  .td-thumb {
    justify-content: center;
  }

  .td-thumb::before {
    display: none;
  }

  .action-buttons {
    flex-direction: column;
    width: 100%;
  }

  .action-buttons button {
    width: 100%;
  }
}
</style>
