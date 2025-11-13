<template>
  <div class="approved-library">
    <div class="library-header">
      <div class="header-info">
        <h2>Approved Photos Library</h2>
        <p>{{ approvedPhotos.length }} approved photos</p>
      </div>
      <div class="header-actions">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search approved photos..."
          class="search-input"
        />
      </div>
    </div>

    <div v-if="loading" class="loading">Loading approved photos...</div>

    <div v-else-if="filteredPhotos.length === 0" class="empty-state card">
      <h3>No approved photos yet</h3>
      <p>Approved tickets will appear here</p>
      <router-link to="/tickets" class="btn btn-primary">
        View Ticket Queue
      </router-link>
    </div>

    <div v-else class="photos-grid">
      <div v-for="photo in filteredPhotos" :key="photo.id" class="photo-card card">
        <div class="photo-header">
          <div class="photo-badge">Approved</div>
          <span class="badge" :class="`badge-${photo.priority}`">{{ photo.priority }}</span>
        </div>

        <div class="photo-thumbnail">
          <img 
            v-if="photo.photoData?.imageUrl" 
            :src="photo.photoData.imageUrl" 
            :alt="photo.photoId"
            class="photo-image"
            @error="handleImageError"
          />
          <div v-else class="thumbnail-placeholder">
            <span class="photo-id">{{ photo.photoId }}</span>
          </div>
        </div>

        <div class="photo-info">
          <div class="photo-title">{{ photo.id }}</div>
          <div class="photo-style">{{ photo.colorChanges }}</div>
          
          <div class="photo-details">
            <div class="detail-item">
              <strong>Partner:</strong> {{ photo.partnerName }}
            </div>
            <div class="detail-item">
              <strong>Approved:</strong> {{ formatDate(photo.approvedAt) }}
            </div>
            <div class="detail-item">
              <strong>Approved By:</strong> {{ formatUsername(photo.approvedBy) }}
            </div>
          </div>

          <div v-if="photo.notes" class="photo-notes">
            <strong>Notes:</strong> {{ photo.notes }}
          </div>
        </div>

        <div class="photo-actions">
          <button class="btn btn-primary btn-sm" @click="viewDetails(photo)">
            View Details
          </button>
          <button class="btn btn-secondary btn-sm">
            Download
          </button>
        </div>
      </div>
    </div>

    <!-- Details Modal -->
    <div v-if="selectedPhoto" class="modal-overlay" @click="closeDetails">
      <div class="modal-content card" @click.stop>
        <h3>{{ selectedPhoto.id }}</h3>
        
        <div class="modal-details">
          <div class="detail-row">
            <strong>Photo ID:</strong>
            <span>{{ selectedPhoto.photoId }}</span>
          </div>
          <div class="detail-row">
            <strong>Style:</strong>
            <span>{{ selectedPhoto.colorChanges }}</span>
          </div>
          <div class="detail-row">
            <strong>Priority:</strong>
            <span class="badge" :class="`badge-${selectedPhoto.priority}`">
              {{ selectedPhoto.priority }}
            </span>
          </div>
          <div class="detail-row">
            <strong>Partner:</strong>
            <span>{{ selectedPhoto.partnerName }}</span>
          </div>
          <div class="detail-row">
            <strong>Created:</strong>
            <span>{{ formatDate(selectedPhoto.createdAt) }}</span>
          </div>
          <div class="detail-row">
            <strong>Completed:</strong>
            <span>{{ formatDate(selectedPhoto.completedAt) }}</span>
          </div>
          <div class="detail-row">
            <strong>Approved:</strong>
            <span>{{ formatDate(selectedPhoto.approvedAt) }}</span>
          </div>
          <div class="detail-row">
            <strong>Approved By:</strong>
            <span>{{ formatUsername(selectedPhoto.approvedBy) }}</span>
          </div>
        </div>

        <div class="description-section">
          <strong>Description:</strong>
          <p>{{ selectedPhoto.description }}</p>
        </div>

        <div v-if="selectedPhoto.notes" class="notes-section">
          <strong>Notes:</strong>
          <p>{{ selectedPhoto.notes }}</p>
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
import { photoAPI } from '../api';

const approvedPhotos = ref([]);
const loading = ref(true);
const searchQuery = ref('');
const selectedPhoto = ref(null);

const filteredPhotos = computed(() => {
  if (!searchQuery.value) return approvedPhotos.value;
  
  const query = searchQuery.value.toLowerCase();
  return approvedPhotos.value.filter(photo =>
    photo.id.toLowerCase().includes(query) ||
    photo.photoId.toLowerCase().includes(query) ||
    (photo.colorChanges && photo.colorChanges.toLowerCase().includes(query)) ||
    photo.partnerName.toLowerCase().includes(query)
  );
});

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const formatUsername = (username) => {
  const usernames = {
    'manager': 'Sarah Johnson',
    'operator': 'Mike Chen'
  };
  return usernames[username] || username.charAt(0).toUpperCase() + username.slice(1);
};

const viewDetails = (photo) => {
  selectedPhoto.value = photo;
};

const closeDetails = () => {
  selectedPhoto.value = null;
};

const handleImageError = (event) => {
  console.error('Image failed to load:', event.target.src);
  event.target.style.display = 'none';
};

const fetchApprovedPhotos = async () => {
  loading.value = true;
  try {
    const response = await photoAPI.getApproved();
    approvedPhotos.value = response.data;
  } catch (error) {
    console.error('Error fetching approved photos:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchApprovedPhotos();
});
</script>

<style scoped>
.approved-library {
  max-width: 1400px;
  margin: 0 auto;
}

.library-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 20px;
  flex-wrap: wrap;
}

.header-info h2 {
  margin: 0 0 4px 0;
  font-size: 24px;
  font-weight: 700;
}

.header-info p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 14px;
}

.search-input {
  padding: 10px 16px;
  border: 2px solid var(--border-color);
  border-radius: 8px;
  font-size: 14px;
  width: 300px;
  max-width: 100%;
}

.search-input:focus {
  outline: none;
  border-color: var(--primary-color);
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

.photos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.photo-card {
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s;
}

.photo-card:hover {
  box-shadow: var(--shadow-lg);
}

.photo-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.photo-badge {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
}

.photo-thumbnail {
  margin-bottom: 16px;
  border-radius: 8px;
  overflow: hidden;
  background: linear-gradient(135deg, #e0e7ff, #c7d2fe);
  aspect-ratio: 4/3;
  position: relative;
}

.photo-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.thumbnail-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.photo-icon {
  font-size: 48px;
}

.photo-id {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.photo-info {
  flex: 1;
  margin-bottom: 16px;
}

.photo-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 4px;
}

.photo-style {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.photo-details {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;
}

.detail-item {
  font-size: 13px;
  display: flex;
  gap: 8px;
}

.detail-item strong {
  color: var(--text-secondary);
  min-width: 90px;
}

.photo-notes {
  margin-top: 12px;
  padding: 12px;
  background-color: var(--bg-color);
  border-radius: 6px;
  font-size: 13px;
}

.photo-notes strong {
  display: block;
  margin-bottom: 4px;
  color: var(--text-secondary);
}

.photo-actions {
  display: flex;
  gap: 8px;
}

.photo-actions button {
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
  max-width: 600px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: var(--primary-color);
}

.modal-details {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 10px;
  background-color: var(--bg-color);
  border-radius: 6px;
  font-size: 14px;
}

.detail-row strong {
  color: var(--text-secondary);
}

.description-section,
.notes-section {
  margin-bottom: 20px;
  padding: 16px;
  background-color: var(--bg-color);
  border-radius: 8px;
}

.description-section strong,
.notes-section strong {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  color: var(--text-secondary);
}

.description-section p,
.notes-section p {
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 768px) {
  .library-header {
    flex-direction: column;
    align-items: stretch;
  }

  .search-input {
    width: 100%;
  }

  .photos-grid {
    grid-template-columns: 1fr;
  }
}
</style>
