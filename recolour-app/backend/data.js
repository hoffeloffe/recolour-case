// Mock data based on the provided ticket files

const photos = [
  {
    id: 'P001',
    photoId: '15377489_5081878',
    name: '15377489_5081878_001.jpg',
    originalPath: 'Ticket 1/15377489_5081878_001.jpg',
    imageUrl: 'http://localhost:3000/images/Ticket 1/15377489_5081878_001.jpg',
    variants: ['001', '002', '007'],
    currentColor: 'Original',
    category: 'Apparel'
  },
  {
    id: 'P002',
    photoId: '15377486_5078866',
    name: '15377486_5078866_001.jpg',
    originalPath: 'Ticket 2/15377486_5078866_001.jpg',
    imageUrl: 'http://localhost:3000/images/Ticket 2/15377486_5078866_001.jpg',
    variants: ['001', '002', '007'],
    currentColor: 'Original',
    category: 'Apparel'
  },
  {
    id: 'P003',
    photoId: '15377488_5078869',
    name: '15377488_5078869_001.jpg',
    originalPath: 'Ticket 3/15377488_5078869_001.jpg',
    imageUrl: 'http://localhost:3000/images/Ticket 3/15377488_5078869_001.jpg',
    variants: ['001', '002', '007'],
    currentColor: 'Original',
    category: 'Apparel'
  },
  {
    id: 'P004',
    photoId: '15377522_5081887',
    name: '15377522_5081887_001.jpg',
    originalPath: 'Ticket 4/15377522_5081887_001.jpg',
    imageUrl: 'http://localhost:3000/images/Ticket 4/15377522_5081887_001.jpg',
    variants: ['001', '002', '007'],
    currentColor: 'Original',
    category: 'Apparel'
  }
];

const partners = [
  {
    id: 'PART001',
    name: 'ColorMaster Studio',
    specialty: 'Solid Colors',
    rating: 4.8,
    turnaroundTime: '2-3 days',
    status: 'active'
  },
  {
    id: 'PART002',
    name: 'Pattern Pro Solutions',
    specialty: 'AOP & Patterns',
    rating: 4.9,
    turnaroundTime: '3-4 days',
    status: 'active'
  },
  {
    id: 'PART003',
    name: 'QuickEdit Graphics',
    specialty: 'Rush Orders',
    rating: 4.5,
    turnaroundTime: '1-2 days',
    status: 'active'
  },
  {
    id: 'PART004',
    name: 'Premium Retouch Co',
    specialty: 'High-End Projects',
    rating: 5.0,
    turnaroundTime: '4-5 days',
    status: 'active'
  }
];

const initialTickets = [
  {
    id: 'TKT001',
    photoId: '15377489_5081878',
    photoData: photos[0],
    colorChanges: 'Granita - Solid',
    description: '15377489_001+002+007 please make pantone color: Granita -solid. Keep clipping path for all pictures (but only 1 clipping path)',
    priority: 'high',
    status: 'pending',
    partnerId: null,
    partnerName: null,
    createdBy: 'operator',
    createdAt: new Date('2024-10-08T10:30:00'),
    updatedAt: new Date('2024-10-08T10:30:00'),
    dueDate: new Date('2024-10-13T17:00:00'),
    notes: ''
  },
  {
    id: 'TKT002',
    photoId: '15377489_5081878',
    photoData: photos[0],
    colorChanges: 'Fuchsia Fedora, AOP Block Libre',
    description: '15377489_001+002+007 please make pantone color: Fuchsia Fedora, AOP Block Libre (as attached: Block Libre)',
    priority: 'medium',
    status: 'sent',
    partnerId: 'PART002',
    partnerName: 'Pattern Pro Solutions',
    createdBy: 'operator',
    createdAt: new Date('2024-10-08T11:00:00'),
    updatedAt: new Date('2024-10-09T09:15:00'),
    sentAt: new Date('2024-10-09T09:15:00'),
    dueDate: new Date('2024-10-13T17:00:00'),
    notes: ''
  },
  {
    id: 'TKT003',
    photoId: '15377486_5078866',
    photoData: photos[1],
    colorChanges: 'Night Sky, AOP White Dots',
    description: '15377486_001+002+007 please make pantone color: Night Sky, AOP White Dots (as attached: DOTS CLOUD DANCER - but night sky, not black)',
    priority: 'high',
    status: 'in_progress',
    partnerId: 'PART002',
    partnerName: 'Pattern Pro Solutions',
    createdBy: 'manager',
    createdAt: new Date('2024-10-07T14:20:00'),
    updatedAt: new Date('2024-10-08T10:00:00'),
    sentAt: new Date('2024-10-08T10:00:00'),
    dueDate: new Date('2024-10-12T17:00:00'),
    notes: ''
  },
  {
    id: 'TKT004',
    photoId: '15377486_5078866',
    photoData: photos[1],
    colorChanges: 'Hedge Green - Solid',
    description: '15377486_001+002+007 please make pantone color: Hedge Green -solid',
    priority: 'medium',
    status: 'completed',
    partnerId: 'PART001',
    partnerName: 'ColorMaster Studio',
    createdBy: 'operator',
    createdAt: new Date('2024-10-06T09:00:00'),
    updatedAt: new Date('2024-10-10T16:30:00'),
    sentAt: new Date('2024-10-06T10:00:00'),
    completedAt: new Date('2024-10-10T16:30:00'),
    dueDate: new Date('2024-10-11T17:00:00'),
    notes: 'Great work, on time'
  },
  {
    id: 'TKT005',
    photoId: '15377486_5078866',
    photoData: photos[1],
    colorChanges: 'Navy Blazer - Solid',
    description: '15377486_001+002+007 please make pantone color: Navy Blazer-solid',
    priority: 'low',
    status: 'completed',
    partnerId: 'PART001',
    partnerName: 'ColorMaster Studio',
    createdBy: 'operator',
    createdAt: new Date('2024-10-05T11:30:00'),
    updatedAt: new Date('2024-10-09T14:00:00'),
    sentAt: new Date('2024-10-05T13:00:00'),
    completedAt: new Date('2024-10-09T14:00:00'),
    dueDate: new Date('2024-10-12T17:00:00'),
    notes: ''
  },
  {
    id: 'TKT006',
    photoId: '15377488_5078869',
    photoData: photos[2],
    colorChanges: 'Hedge Green - Solid',
    description: '15377488_001+002+007 please make pantone color: Hedge Green -solid',
    priority: 'medium',
    status: 'approved',
    partnerId: 'PART001',
    partnerName: 'ColorMaster Studio',
    createdBy: 'manager',
    createdAt: new Date('2024-10-04T10:00:00'),
    updatedAt: new Date('2024-10-10T10:00:00'),
    sentAt: new Date('2024-10-04T11:00:00'),
    completedAt: new Date('2024-10-08T15:00:00'),
    approvedAt: new Date('2024-10-10T10:00:00'),
    approvedBy: 'manager',
    dueDate: new Date('2024-10-10T17:00:00'),
    notes: 'Approved for production'
  },
  {
    id: 'TKT007',
    photoId: '15377488_5078869',
    photoData: photos[2],
    colorChanges: 'Navy Blazer - Solid',
    description: '15377488_001+002+007 please make pantone color: Navy Blazer-solid',
    priority: 'low',
    status: 'rejected',
    partnerId: 'PART001',
    partnerName: 'ColorMaster Studio',
    createdBy: 'operator',
    createdAt: new Date('2024-10-03T09:00:00'),
    updatedAt: new Date('2024-10-09T11:00:00'),
    sentAt: new Date('2024-10-03T10:00:00'),
    completedAt: new Date('2024-10-07T14:00:00'),
    rejectedAt: new Date('2024-10-09T11:00:00'),
    rejectedBy: 'manager',
    dueDate: new Date('2024-10-09T17:00:00'),
    notes: 'Color not matching specification, needs revision'
  },
  {
    id: 'TKT008',
    photoId: '15377488_5078869',
    photoData: photos[2],
    colorChanges: 'Night Sky, AOP White Dots',
    description: '15377488_001+002+007 please make pantone color: Night Sky, AOP White Dots (as attached: DOTS CLOUD DANCER - but night sky, not black)',
    priority: 'high',
    status: 'approved',
    partnerId: 'PART002',
    partnerName: 'Pattern Pro Solutions',
    createdBy: 'manager',
    createdAt: new Date('2024-10-02T13:00:00'),
    updatedAt: new Date('2024-10-09T16:00:00'),
    sentAt: new Date('2024-10-02T14:00:00'),
    completedAt: new Date('2024-10-07T16:00:00'),
    approvedAt: new Date('2024-10-09T16:00:00'),
    approvedBy: 'manager',
    dueDate: new Date('2024-10-08T17:00:00'),
    notes: 'Excellent quality'
  },
  {
    id: 'TKT009',
    photoId: '15377522_5081887',
    photoData: photos[3],
    colorChanges: 'Granita - Solid',
    description: '15377522_001+002+007 please make pantone color: Granita -solid',
    priority: 'medium',
    status: 'sent',
    partnerId: 'PART001',
    partnerName: 'ColorMaster Studio',
    createdBy: 'operator',
    createdAt: new Date('2024-10-09T08:00:00'),
    updatedAt: new Date('2024-10-09T09:00:00'),
    sentAt: new Date('2024-10-09T09:00:00'),
    dueDate: new Date('2024-10-14T17:00:00'),
    notes: ''
  },
  {
    id: 'TKT010',
    photoId: '15377522_5081887',
    photoData: photos[3],
    colorChanges: 'Fuchsia Fedora, AOP Block Libre',
    description: '15377522_001+002+007 please make pantone color: Fuchsia Fedora, AOP Block Libre (as attached: Block Libre)',
    priority: 'high',
    status: 'pending',
    partnerId: null,
    partnerName: null,
    createdBy: 'operator',
    createdAt: new Date('2024-10-10T10:00:00'),
    updatedAt: new Date('2024-10-10T10:00:00'),
    dueDate: new Date('2024-10-15T17:00:00'),
    notes: ''
  }
];

const users = [
  {
    id: 'U001',
    username: 'manager',
    password: 'manager123', // In production, this should be hashed
    role: 'manager',
    fullName: 'Sarah Johnson',
    email: 'sarah.johnson@recolour.com'
  },
  {
    id: 'U002',
    username: 'operator',
    password: 'operator123', // In production, this should be hashed
    role: 'operator',
    fullName: 'Mike Chen',
    email: 'mike.chen@recolour.com'
  }
];

module.exports = {
  photos,
  partners,
  initialTickets,
  users
};
