const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { photos, partners, initialTickets, users } = require('./data');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Serve static images from the parent directory (Ticket folders)
app.use('/images', express.static(path.join(__dirname, '../../')));

// In-memory data storage (simulating a database)
let tickets = [...initialTickets];
let approvedPhotos = initialTickets.filter(t => t.status === 'approved');
let ticketIdCounter = 11;

// Helper function to generate ticket ID
const generateTicketId = () => {
  const id = `TKT${String(ticketIdCounter).padStart(3, '0')}`;
  ticketIdCounter++;
  return id;
};

// ==================== AUTH ENDPOINTS ====================

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  const user = users.find(u => u.username === username && u.password === password);
  
  if (user) {
    // Don't send password back
    const { password, ...userWithoutPassword } = user;
    res.json({ 
      success: true, 
      user: userWithoutPassword,
      message: 'Login successful' 
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: 'Invalid credentials' 
    });
  }
});

// ==================== TICKET ENDPOINTS ====================

// Get all tickets
app.get('/api/tickets', (req, res) => {
  const { status, priority, partnerId, search } = req.query;
  
  let filteredTickets = [...tickets];
  
  // Apply filters
  if (status && status !== 'all') {
    filteredTickets = filteredTickets.filter(t => t.status === status);
  }
  
  if (priority && priority !== 'all') {
    filteredTickets = filteredTickets.filter(t => t.priority === priority);
  }
  
  if (partnerId && partnerId !== 'all') {
    filteredTickets = filteredTickets.filter(t => t.partnerId === partnerId);
  }
  
  if (search) {
    const searchLower = search.toLowerCase();
    filteredTickets = filteredTickets.filter(t => 
      t.id.toLowerCase().includes(searchLower) ||
      t.photoId.toLowerCase().includes(searchLower) ||
      (t.colorChanges && t.colorChanges.toLowerCase().includes(searchLower)) ||
      t.description.toLowerCase().includes(searchLower)
    );
  }
  
  // Sort by updated date (newest first)
  filteredTickets.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  
  res.json(filteredTickets);
});

// Get single ticket
app.get('/api/tickets/:id', (req, res) => {
  const ticket = tickets.find(t => t.id === req.params.id);
  
  if (ticket) {
    res.json(ticket);
  } else {
    res.status(404).json({ message: 'Ticket not found' });
  }
});

// Create new ticket
app.post('/api/tickets', (req, res) => {
  const { photoId, colorChanges, description, priority, createdBy, dueDate, selectedColors, notes } = req.body;
  
  // Find photo data
  const photoData = photos.find(p => p.photoId === photoId);
  
  if (!photoData) {
    return res.status(400).json({ message: 'Invalid photo ID' });
  }
  
  const newTicket = {
    id: generateTicketId(),
    photoId,
    photoData,
    colorChanges,
    selectedColors: selectedColors || [],
    description,
    priority,
    status: 'pending',
    partnerId: null,
    partnerName: null,
    createdBy,
    createdAt: new Date(),
    updatedAt: new Date(),
    dueDate: dueDate ? new Date(dueDate) : new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // Default 5 days
    notes: notes || ''
  };
  
  tickets.push(newTicket);
  
  res.status(201).json(newTicket);
});

// Update ticket
app.patch('/api/tickets/:id', (req, res) => {
  const ticketIndex = tickets.findIndex(t => t.id === req.params.id);
  
  if (ticketIndex === -1) {
    return res.status(404).json({ message: 'Ticket not found' });
  }
  
  const updates = req.body;
  const ticket = tickets[ticketIndex];
  
  // Handle status changes
  if (updates.status) {
    if (updates.status === 'sent' && updates.partnerId) {
      const partner = partners.find(p => p.id === updates.partnerId);
      updates.partnerName = partner ? partner.name : null;
      updates.sentAt = new Date();
    } else if (updates.status === 'completed') {
      updates.completedAt = new Date();
    } else if (updates.status === 'approved') {
      updates.approvedAt = new Date();
      updates.approvedBy = updates.approvedBy || 'manager';
      
      // Add to approved photos
      approvedPhotos.push({
        ...ticket,
        ...updates,
        approvedAt: new Date()
      });
    } else if (updates.status === 'rejected') {
      updates.rejectedAt = new Date();
      updates.rejectedBy = updates.rejectedBy || 'manager';
      // Return to pending status for revision
      updates.status = 'pending';
      updates.partnerId = null;
      updates.partnerName = null;
    }
  }
  
  // Update ticket
  tickets[ticketIndex] = {
    ...ticket,
    ...updates,
    updatedAt: new Date()
  };
  
  res.json(tickets[ticketIndex]);
});

// Delete ticket
app.delete('/api/tickets/:id', (req, res) => {
  const ticketIndex = tickets.findIndex(t => t.id === req.params.id);
  
  if (ticketIndex === -1) {
    return res.status(404).json({ message: 'Ticket not found' });
  }
  
  tickets.splice(ticketIndex, 1);
  res.json({ message: 'Ticket deleted successfully' });
});

// ==================== PHOTO ENDPOINTS ====================

// Get all photos
app.get('/api/photos', (req, res) => {
  res.json(photos);
});

// Get approved photos
app.get('/api/photos/approved', (req, res) => {
  res.json(approvedPhotos);
});

// ==================== PARTNER ENDPOINTS ====================

// Get all partners
app.get('/api/partners', (req, res) => {
  res.json(partners);
});

// Get partner statistics
app.get('/api/partners/:id/stats', (req, res) => {
  const partnerId = req.params.id;
  
  const partnerTickets = tickets.filter(t => t.partnerId === partnerId);
  const completed = partnerTickets.filter(t => t.status === 'completed' || t.status === 'approved').length;
  const inProgress = partnerTickets.filter(t => t.status === 'in_progress').length;
  const pending = partnerTickets.filter(t => t.status === 'sent').length;
  
  res.json({
    partnerId,
    totalTickets: partnerTickets.length,
    completed,
    inProgress,
    pending
  });
});

// ==================== STATISTICS ENDPOINTS ====================

// Get dashboard statistics
app.get('/api/stats', (req, res) => {
  const stats = {
    totalTickets: tickets.length,
    pending: tickets.filter(t => t.status === 'pending').length,
    sent: tickets.filter(t => t.status === 'sent').length,
    inProgress: tickets.filter(t => t.status === 'in_progress').length,
    completed: tickets.filter(t => t.status === 'completed').length,
    approved: tickets.filter(t => t.status === 'approved').length,
    rejected: tickets.filter(t => t.status === 'rejected').length,
    awaitingApproval: tickets.filter(t => t.status === 'completed').length,
    approvedPhotos: approvedPhotos.length,
    totalPartners: partners.length,
    activePartners: partners.filter(p => p.status === 'active').length,
    
    // Priority breakdown
    highPriority: tickets.filter(t => t.priority === 'high' && t.status !== 'approved').length,
    mediumPriority: tickets.filter(t => t.priority === 'medium' && t.status !== 'approved').length,
    lowPriority: tickets.filter(t => t.priority === 'low' && t.status !== 'approved').length,
    
    // Recent activity
    recentTickets: tickets
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map(t => ({
        id: t.id,
        photoId: t.photoId,
        colorChanges: t.colorChanges,
        status: t.status,
        createdAt: t.createdAt
      }))
  };
  
  res.json(stats);
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`Recolour Backend Server running on http://localhost:${PORT}`);
  console.log(`Total tickets: ${tickets.length}`);
  console.log(`Total photos: ${photos.length}`);
  console.log(`Total partners: ${partners.length}`);
});
