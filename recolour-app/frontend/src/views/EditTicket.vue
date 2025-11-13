<template>
  <div class="new-ticket">
    <!-- Loading State -->
    <div v-if="initialLoading" class="card loading-card">
      <div class="loading">Loading ticket...</div>
    </div>

    <!-- Error State -->
    <div v-else-if="loadError" class="card error-card">
      <h3>{{ loadError }}</h3>
      <router-link to="/tickets" class="btn btn-primary">Back to Tickets</router-link>
    </div>

    <!-- Locked State -->
    <div v-else-if="ticket && ticket.status !== 'pending'" class="card locked-card">
      <h2>❌ Ticket Locked</h2>
      <p>This ticket has been sent to a partner and can no longer be edited.</p>
      <div class="ticket-info">
        <p><strong>Ticket ID:</strong> {{ ticket.id }}</p>
        <p><strong>Status:</strong> <span class="badge" :class="`badge-${ticket.status}`">{{ ticket.status }}</span></p>
        <p><strong>Style:</strong> {{ ticket.colorChanges }}</p>
      </div>
      <router-link to="/tickets" class="btn btn-primary">Back to Tickets</router-link>
    </div>

    <!-- Edit Form -->
    <div v-else class="form-container">
      <div class="card">
        <h2 class="form-title">Edit Ticket {{ ticket?.id }}</h2>

        <form @submit.prevent="handleSubmit">
          <div class="input-group">
            <label for="photoId">Photo ID *</label>
            <select id="photoId" v-model="form.photoId" required>
              <option value="">-- Select Photo --</option>
              <option v-for="photo in ticketStore.photos" :key="photo.id" :value="photo.photoId">
                {{ photo.photoId }} - {{ photo.name }}
              </option>
            </select>
            <small class="help-text">Select the photo that needs recolouring</small>
          </div>

          <!-- Image Preview & Color Picker -->
          <div v-if="selectedPhoto && selectedPhoto.imageUrl" class="input-group">
            <label>Selected Photo - Click and Drag to Select Area</label>
            <div class="image-container">
              <canvas 
                ref="colorCanvas"
                @mousedown="startSelection"
                @mousemove="updateSelection"
                @mouseup="endSelection"
                @mouseleave="cancelSelection"
                class="color-picker-canvas"
              ></canvas>
              <img 
                ref="selectedImage"
                :src="selectedPhoto.imageUrl" 
                @load="loadImageToCanvas"
                crossorigin="anonymous"
                style="display: none;"
              />
            </div>
            <small class="help-text">Click and drag on the image to select an area. The average color will be extracted</small>
          </div>


          <!-- Selected Colors -->
          <div v-if="selectedColors.length > 0" class="input-group">
            <label>Colors to Change</label>
            <div class="color-list">
              <div v-for="(colorItem, index) in selectedColors" :key="index" class="color-item">
                <div class="color-change-row">
                  <div class="color-from">
                    <label class="color-label">From:</label>
                    <div class="color-swatch" :style="{ backgroundColor: colorItem.from }"></div>
                    <span class="color-code">{{ colorItem.from }}</span>
                  </div>
                  <div class="arrow">→</div>
                  <div class="color-to">
                    <label class="color-label">To:</label>
                    <div class="pantone-search-container">
                      <input 
                        type="text"
                        v-model="colorItem.searchQuery"
                        @input="updateSearch(index)"
                        @focus="showDropdown(index)"
                        @blur="hideDropdown(index)"
                        placeholder="Search Pantone color..."
                        class="pantone-input"
                      />
                      <div 
                        v-if="colorItem.toHex" 
                        class="color-swatch small"
                        :style="{ backgroundColor: colorItem.toHex }"
                      ></div>
                      
                      <!-- Dropdown with search results -->
                      <div 
                        v-if="colorItem.showDropdown && colorItem.filteredPantones && colorItem.filteredPantones.length > 0"
                        class="pantone-dropdown"
                      >
                        <div 
                          v-for="pantone in colorItem.filteredPantones"
                          :key="pantone.code"
                          class="pantone-option"
                          @mousedown.prevent="selectPantoneFromDropdown(index, pantone)"
                        >
                          <div class="pantone-option-swatch" :style="{ backgroundColor: pantone.hex }"></div>
                          <span class="pantone-option-text">{{ pantone.name }} ({{ pantone.code }})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <button type="button" @click="removeColor(index)" class="btn-remove">×</button>
              </div>
            </div>
          </div>

          <div class="input-group">
            <label for="colorChanges">Style / Color Request *</label>
            <input
              id="colorChanges"
              v-model="form.colorChanges"
              type="text"
              placeholder="e.g., Granita - Solid, Navy Blazer - Solid"
              required
            />
            <small class="help-text">Enter the style name or brief color summary</small>
          </div>

          <div class="input-group">
            <label for="description">Description *</label>
            <textarea
              id="description"
              v-model="form.description"
              placeholder="Provide detailed instructions for the recolour request..."
              rows="6"
              required
            ></textarea>
            <small class="help-text">Include specific instructions, variants, and special requirements</small>
          </div>

          <div class="form-row">
            <div class="input-group">
              <label for="priority">Priority *</label>
              <select id="priority" v-model="form.priority" required>
                <option value="low">Low</option>
                <option value="medium" selected>Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div class="input-group">
              <label for="dueDate">Due Date</label>
              <input
                id="dueDate"
                v-model="form.dueDate"
                type="date"
                :min="minDate"
              />
            </div>
          </div>

          <div class="input-group">
            <label for="notes">Notes (Optional)</label>
            <textarea
              id="notes"
              v-model="form.notes"
              placeholder="Any additional notes or comments..."
              rows="3"
            ></textarea>
          </div>

          <div v-if="error" class="error-message">
            {{ error }}
          </div>

          <div v-if="success" class="success-message">
            Ticket updated successfully! Redirecting...
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary" :disabled="loading">
              {{ loading ? 'Updating...' : 'Update Ticket' }}
            </button>
            <router-link to="/tickets" class="btn btn-secondary">
              Cancel
            </router-link>
          </div>
        </form>
      </div>

      <!-- Preview Card -->
      <div class="card preview-card">
        <h3 class="preview-title">Ticket Preview</h3>
        
        <div class="preview-content">
          <div class="preview-item">
            <strong>Photo ID:</strong>
            <span>{{ form.photoId || 'Not selected' }}</span>
          </div>

          <div class="preview-item">
            <strong>Style:</strong>
            <span>{{ form.colorChanges || 'Not specified' }}</span>
          </div>

          <div class="preview-item">
            <strong>Priority:</strong>
            <span class="badge" :class="`badge-${form.priority}`">{{ form.priority }}</span>
          </div>

          <div class="preview-item">
            <strong>Due Date:</strong>
            <span>{{ form.dueDate || 'Default (5 days)' }}</span>
          </div>

          <div v-if="selectedColors.length > 0" class="preview-item">
            <strong>Color Changes:</strong>
            <div class="preview-color-changes">
              <div v-for="(colorItem, idx) in selectedColors" :key="idx" class="preview-change">
                <div class="preview-color-swatch" :style="{ backgroundColor: colorItem.from }"></div>
                <span class="preview-arrow">→</span>
                <span class="preview-color-name">{{ colorItem.to || 'Not specified' }}</span>
              </div>
            </div>
          </div>

          <div v-if="form.description" class="preview-description">
            <strong>Description:</strong>
            <p>{{ form.description }}</p>
          </div>

          <div v-if="form.notes" class="preview-notes">
            <strong>Notes:</strong>
            <p>{{ form.notes }}</p>
          </div>
        </div>

        <div class="preview-tips">
          <h4>Tips</h4>
          <ul>
            <li>Be specific about color names and variants</li>
            <li>Mention if clipping paths are needed</li>
            <li>Set appropriate priority based on urgency</li>
            <li>Include reference images if available</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useTicketStore } from '../stores/tickets';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const router = useRouter();
const ticketStore = useTicketStore();
const authStore = useAuthStore();

const ticket = ref(null);
const initialLoading = ref(true);
const loadError = ref('');

const form = reactive({
  photoId: '',
  colorChanges: '',
  description: '',
  priority: 'medium',
  dueDate: '',
  notes: ''
});

const loading = ref(false);
const error = ref('');
const success = ref(false);
const selectedColors = ref([]);
const colorCanvas = ref(null);
const selectedImage = ref(null);
const isSelecting = ref(false);
const selectionStart = ref({ x: 0, y: 0 });
const selectionEnd = ref({ x: 0, y: 0 });

// Popular Pantone Colors
const pantoneColors = [
  { code: '19-4052', name: 'Classic Blue', hex: '#0f4c81' },
  { code: '15-4020', name: 'Living Coral', hex: '#ff6f61' },
  { code: '17-3938', name: 'Ultra Violet', hex: '#5f4b8b' },
  { code: '15-0343', name: 'Greenery', hex: '#88b04b' },
  { code: '13-1520', name: 'Rose Quartz', hex: '#f7cac9' },
  { code: '15-3919', name: 'Serenity', hex: '#91a8d0' },
  { code: '18-3838', name: 'Radiant Orchid', hex: '#b565a7' },
  { code: '17-5641', name: 'Emerald', hex: '#009b77' },
  { code: '17-1463', name: 'Tangerine Tango', hex: '#dd4124' },
  { code: '18-2120', name: 'Honeysuckle', hex: '#d94f70' },
  { code: '19-1664', name: 'Marsala', hex: '#964f4c' },
  { code: '18-1549', name: 'Flame', hex: '#e2583e' },
  { code: '19-4050', name: 'True Blue', hex: '#0072b5' },
  { code: '19-3952', name: 'Navy Blazer', hex: '#2e4a62' },
  { code: '11-0601', name: 'Bright White', hex: '#f4f4f4' },
  { code: '19-0303', name: 'Jet Black', hex: '#2b2b2b' },
  { code: '14-4122', name: 'Sky Blue', hex: '#76b6d7' },
  { code: '15-5217', name: 'Turquoise', hex: '#45b5aa' },
  { code: '17-1456', name: 'Red Orange', hex: '#f96714' },
  { code: '14-0756', name: 'Lemon Yellow', hex: '#fce300' },
];

const minDate = computed(() => {
  const today = new Date();
  return today.toISOString().split('T')[0];
});

const selectedPhoto = computed(() => {
  if (!form.photoId) return null;
  return ticketStore.photos.find(p => p.photoId === form.photoId);
});

const loadImageToCanvas = () => {
  const canvas = colorCanvas.value;
  const img = selectedImage.value;
  
  if (!canvas || !img) return;
  
  const ctx = canvas.getContext('2d');
  
  // Set canvas size to match container width while maintaining aspect ratio
  const maxWidth = 600;
  const scale = maxWidth / img.naturalWidth;
  canvas.width = maxWidth;
  canvas.height = img.naturalHeight * scale;
  
  // Draw the image
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
};

const getCanvasCoordinates = (event) => {
  const canvas = colorCanvas.value;
  if (!canvas) return { x: 0, y: 0 };
  
  const rect = canvas.getBoundingClientRect();
  const scaleX = canvas.width / rect.width;
  const scaleY = canvas.height / rect.height;
  
  const x = (event.clientX - rect.left) * scaleX;
  const y = (event.clientY - rect.top) * scaleY;
  
  return { x, y };
};

const startSelection = (event) => {
  const canvas = colorCanvas.value;
  if (!canvas) return;
  
  const coords = getCanvasCoordinates(event);
  
  isSelecting.value = true;
  selectionStart.value = coords;
  selectionEnd.value = coords;
};

const updateSelection = (event) => {
  if (!isSelecting.value) return;
  
  const coords = getCanvasCoordinates(event);
  selectionEnd.value = coords;
  
  // Redraw the image with selection box
  drawSelectionBox();
};

const endSelection = (event) => {
  if (!isSelecting.value) return;
  
  const coords = getCanvasCoordinates(event);
  selectionEnd.value = coords;
  isSelecting.value = false;
  
  // Get dominant color from selected area
  extractColorFromSelection();
  
  // Redraw without selection box
  const canvas = colorCanvas.value;
  const img = selectedImage.value;
  if (canvas && img) {
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }
};

const cancelSelection = () => {
  if (!isSelecting.value) return;
  
  isSelecting.value = false;
  
  // Redraw without selection box
  const canvas = colorCanvas.value;
  const img = selectedImage.value;
  if (canvas && img) {
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }
};

const drawSelectionBox = () => {
  const canvas = colorCanvas.value;
  const img = selectedImage.value;
  if (!canvas || !img) return;
  
  const ctx = canvas.getContext('2d');
  
  // Redraw image
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  
  // Draw selection rectangle
  const startX = Math.min(selectionStart.value.x, selectionEnd.value.x);
  const startY = Math.min(selectionStart.value.y, selectionEnd.value.y);
  const width = Math.abs(selectionEnd.value.x - selectionStart.value.x);
  const height = Math.abs(selectionEnd.value.y - selectionStart.value.y);
  
  // Draw semi-transparent overlay
  ctx.fillStyle = 'rgba(102, 126, 234, 0.2)';
  ctx.fillRect(startX, startY, width, height);
  
  // Draw border
  ctx.strokeStyle = '#667eea';
  ctx.lineWidth = 2;
  ctx.strokeRect(startX, startY, width, height);
};

const extractColorFromSelection = () => {
  const canvas = colorCanvas.value;
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  
  const startX = Math.min(selectionStart.value.x, selectionEnd.value.x);
  const startY = Math.min(selectionStart.value.y, selectionEnd.value.y);
  const width = Math.abs(selectionEnd.value.x - selectionStart.value.x);
  const height = Math.abs(selectionEnd.value.y - selectionStart.value.y);
  
  // Ensure minimum size
  if (width < 5 || height < 5) return;
  
  // Get pixel data from selected area
  const imageData = ctx.getImageData(startX, startY, width, height);
  const pixels = imageData.data;
  
  // Calculate average color
  let r = 0, g = 0, b = 0;
  const pixelCount = width * height;
  
  for (let i = 0; i < pixels.length; i += 4) {
    r += pixels[i];
    g += pixels[i + 1];
    b += pixels[i + 2];
  }
  
  r = Math.round(r / pixelCount);
  g = Math.round(g / pixelCount);
  b = Math.round(b / pixelCount);
  
  // Convert to HEX
  const hex = '#' + [r, g, b]
    .map(x => x.toString(16).padStart(2, '0'))
    .join('');
  
  // Add color if not already selected
  const alreadyExists = selectedColors.value.some(item => item.from === hex);
  if (!alreadyExists) {
    selectedColors.value.push({
      from: hex,
      to: '',
      toHex: null,
      pantoneCode: '',
      searchQuery: '',
      showDropdown: false,
      filteredPantones: []
    });
  }
};

const removeColor = (index) => {
  selectedColors.value.splice(index, 1);
};

const showDropdown = (index) => {
  const colorItem = selectedColors.value[index];
  if (!colorItem.filteredPantones || colorItem.filteredPantones.length === 0) {
    colorItem.filteredPantones = pantoneColors;
  }
  colorItem.showDropdown = true;
};

const updateSearch = (index) => {
  const colorItem = selectedColors.value[index];
  const query = colorItem.searchQuery.toLowerCase().trim();
  
  if (!query) {
    colorItem.filteredPantones = pantoneColors;
  } else {
    colorItem.filteredPantones = pantoneColors.filter(p => 
      p.name.toLowerCase().includes(query) || 
      p.code.toLowerCase().includes(query)
    );
  }
  
  colorItem.showDropdown = true;
};

const selectPantoneFromDropdown = (index, pantone) => {
  const colorItem = selectedColors.value[index];
  colorItem.searchQuery = `${pantone.name} (${pantone.code})`;
  colorItem.to = `${pantone.name} (${pantone.code})`;
  colorItem.toHex = pantone.hex;
  colorItem.pantoneCode = pantone.code;
  colorItem.showDropdown = false;
};

const hideDropdown = (index) => {
  setTimeout(() => {
    selectedColors.value[index].showDropdown = false;
  }, 200);
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = '';
  success.value = false;

  const ticketData = {
    photoId: form.photoId,
    colorChanges: form.colorChanges,
    description: form.description,
    priority: form.priority,
    dueDate: form.dueDate || undefined,
    notes: form.notes,
    selectedColors: selectedColors.value
  };

  const result = await ticketStore.updateTicket(ticket.value.id, ticketData);

  if (result.success) {
    success.value = true;
    setTimeout(() => {
      router.push('/tickets');
    }, 1500);
  } else {
    error.value = result.message || 'Failed to update ticket';
  }

  loading.value = false;
};

// Watch for photo changes to reset colors (but only after initial load)
const isInitialLoad = ref(true);

watch(() => form.photoId, () => {
  if (!isInitialLoad.value) {
    selectedColors.value = [];
  }
});

onMounted(async () => {
  const ticketId = route.params.id;
  
  try {
    await ticketStore.fetchPhotos();
    await ticketStore.fetchTickets();
    ticket.value = ticketStore.tickets.find(t => t.id === ticketId);
    
    if (!ticket.value) {
      loadError.value = 'Ticket not found';
    } else if (ticket.value.status === 'pending') {
      // Pre-fill form with ticket data
      form.photoId = ticket.value.photoId;
      form.colorChanges = ticket.value.colorChanges || '';
      form.description = ticket.value.description;
      form.priority = ticket.value.priority;
      form.dueDate = ticket.value.dueDate ? new Date(ticket.value.dueDate).toISOString().split('T')[0] : '';
      form.notes = ticket.value.notes || '';
      
      // Pre-fill selected colors - Use nextTick to ensure watchers settle
      await nextTick();
      
      if (ticket.value.selectedColors) {
        selectedColors.value = ticket.value.selectedColors.map(c => ({
          from: c.from || '',
          to: c.to || '',
          toHex: c.toHex || null,
          pantoneCode: c.pantoneCode || '',
          searchQuery: c.searchQuery || c.to || '',
          showDropdown: false,
          filteredPantones: []
        }));
      }
      
      // Mark initial load complete
      isInitialLoad.value = false;
    }
  } catch (err) {
    loadError.value = 'Failed to load ticket';
  } finally {
    initialLoading.value = false;
  }
});
</script>

<style scoped>
.new-ticket {
  max-width: 1200px;
  margin: 0 auto;
}

.form-container {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 24px;
  align-items: start;
}

.form-title {
  margin: 0 0 24px 0;
  font-size: 24px;
  font-weight: 700;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.help-text {
  display: block;
  margin-top: 4px;
  font-size: 12px;
  color: var(--text-secondary);
}

.error-message {
  background-color: #fee2e2;
  color: #991b1b;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 14px;
}

.success-message {
  background-color: #d1fae5;
  color: #065f46;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 16px;
  font-size: 14px;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.preview-card {
  position: sticky;
}

.preview-title {
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
}

.preview-content {
  margin-bottom: 24px;
}

.preview-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid var(--border-color);
  font-size: 14px;
}

.preview-item:has(.preview-color-changes) {
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.preview-item strong {
  color: var(--text-secondary);
}

.preview-color-changes {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.preview-change {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  background-color: var(--bg-color);
  border-radius: 6px;
}

.preview-color-swatch {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  border: 2px solid var(--border-color);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.preview-arrow {
  color: var(--primary-color);
  font-weight: bold;
}

.preview-color-name {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  flex: 1;
}

.preview-description,
.preview-notes {
  margin-top: 16px;
  padding: 12px;
  background-color: var(--bg-color);
  border-radius: 6px;
}

.preview-description strong,
.preview-notes strong {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  color: var(--text-secondary);
}

.preview-description p,
.preview-notes p {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-primary);
}

.preview-tips {
  padding: 16px;
  background: linear-gradient(135deg, #fef3c7, #fde68a);
  border-radius: 8px;
}

.preview-tips h4 {
  margin: 0 0 12px 0;
  font-size: 14px;
  font-weight: 600;
}

.preview-tips ul {
  margin: 0;
  padding-left: 20px;
}

.preview-tips li {
  font-size: 13px;
  margin-bottom: 6px;
  line-height: 1.4;
}

/* Image Color Picker */
.image-container {
  border: 2px solid var(--border-color);
  border-radius: 12px;
  overflow: hidden;
  background: linear-gradient(135deg, #f0f0f0 25%, #e0e0e0 25%, #e0e0e0 50%, #f0f0f0 50%, #f0f0f0 75%, #e0e0e0 75%, #e0e0e0);
  background-size: 20px 20px;
}

.color-picker-canvas {
  display: block;
  width: 100%;
  cursor: crosshair;
  user-select: none;
}

/* Selected Colors List */
.color-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.color-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background-color: var(--bg-color);
  border-radius: 8px;
  border: 2px solid var(--border-color);
  transition: all 0.2s;
}

.color-item:hover {
  border-color: var(--primary-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.color-change-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.color-from,
.color-to {
  display: flex;
  align-items: center;
  gap: 8px;
}

.color-label {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  margin: 0;
}

.arrow {
  font-size: 20px;
  color: var(--primary-color);
  font-weight: bold;
}

.color-swatch {
  width: 40px;
  height: 40px;
  border-radius: 6px;
  border: 2px solid var(--border-color);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.color-swatch.small {
  width: 32px;
  height: 32px;
}

.color-code {
  font-family: 'Courier New', monospace;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
}

.pantone-search-container {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
}

.pantone-input {
  padding: 8px 12px;
  border: 2px solid var(--border-color);
  border-radius: 6px;
  font-size: 14px;
  width: 250px;
  transition: border-color 0.2s;
  background-color: white;
}

.pantone-input:focus {
  outline: none;
  border-color: var(--primary-color);
}

.pantone-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  width: 350px;
  margin-top: 4px;
  max-height: 300px;
  overflow-y: auto;
  background: white;
  border: 2px solid var(--primary-color);
  border-radius: 8px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
  z-index: 1000;
}

.pantone-dropdown::-webkit-scrollbar {
  width: 8px;
}

.pantone-dropdown::-webkit-scrollbar-track {
  background: var(--bg-color);
  border-radius: 4px;
}

.pantone-dropdown::-webkit-scrollbar-thumb {
  background: var(--primary-color);
  border-radius: 4px;
}

.pantone-dropdown::-webkit-scrollbar-thumb:hover {
  background: var(--primary-dark);
}

.pantone-option {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.pantone-option:hover {
  background-color: var(--bg-color);
}

.pantone-option:first-child {
  border-radius: 6px 6px 0 0;
}

.pantone-option:last-child {
  border-radius: 0 0 6px 6px;
}

.pantone-option-swatch {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  border: 2px solid var(--border-color);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.pantone-option-text {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
}

.btn-remove {
  width: 32px;
  height: 32px;
  padding: 0;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-remove:hover {
  background: linear-gradient(135deg, #dc2626, #b91c1c);
  transform: scale(1.1);
}

/* Loading, Error, and Locked States */
.loading-card,
.error-card,
.locked-card {
  padding: 40px;
  text-align: center;
}

.loading {
  font-size: 18px;
  color: var(--text-secondary);
}

.error-card h3 {
  color: var(--danger-color);
  margin-bottom: 20px;
}

.locked-card h2 {
  font-size: 28px;
  margin-bottom: 16px;
}

.locked-card p {
  font-size: 16px;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.ticket-info {
  background: var(--bg-color);
  padding: 20px;
  border-radius: 8px;
  margin: 20px auto;
  text-align: left;
  max-width: 400px;
}

.ticket-info p {
  margin: 10px 0;
  font-size: 14px;
}

@media (max-width: 1024px) {
  .form-container {
    grid-template-columns: 1fr;
  }

  .preview-card {
    position: static;
  }
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
