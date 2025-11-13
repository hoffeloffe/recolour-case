# Recolour App - Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

## Quick Start

### Option 1: Automated Setup (Recommended)

Run the setup script from the `recolour-app` directory:

**Windows:**
```powershell
cd recolour-app
.\setup.bat
```

This will:
1. Install backend dependencies
2. Install frontend dependencies
3. Start both servers concurrently

### Option 2: Manual Setup

#### Step 1: Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on **http://localhost:3000**

#### Step 2: Frontend Setup (in a new terminal)

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on **http://localhost:5173**

## Access the Application

1. Open your browser and go to: **http://localhost:5173**

2. Login with demo credentials:

   **Manager Account:**
   - Username: `manager`
   - Password: `manager123`
   - Full access to all features including approval/rejection

   **Operator Account:**
   - Username: `operator`
   - Password: `operator123`
   - Can create tickets and send to partners

## Application Features

### ✅ Implemented Features

1. **Authentication & Authorization**
   - Login system with role-based access
   - Manager and Operator roles with different permissions
   - Persistent sessions

2. **Dashboard**
   - KPI cards showing pending, in progress, awaiting approval, and approved counts
   - Priority breakdown visualization
   - Status overview
   - Recent activity feed
   - Quick action shortcuts

3. **Ticket Creation**
   - Form to create recolour tickets
   - Photo ID selection from mock data
   - Style/color specification
   - Priority setting (High, Medium, Low)
   - Due date selection
   - Live preview panel
   - Form validation

4. **Ticket Queue**
   - List all tickets with detailed information
   - Filter by status, priority, partner
   - Search functionality
   - Status workflow:
     - Pending → Send to Partner → Sent
     - Sent → In Progress
     - In Progress → Completed
     - Completed → Approved/Rejected (Manager only)
   - Visual status badges

5. **Partner Integration**
   - Partner selection modal
   - Send tickets to specific partners
   - Track partner assignments
   - Simulated partner workflow

6. **Approval System (Manager Only)**
   - Review completed tickets
   - Approve to move to Approved Library
   - Reject with reason to return to queue
   - Approval history tracking

7. **Approved Library**
   - View all approved photos
   - Search approved items
   - Detailed view modal
   - Download functionality placeholder

8. **Partner Overview**
   - List all partners with information
   - Performance statistics per partner
   - Rating display
   - Turnaround time information
   - Assign tickets to partners

9. **Navigation**
   - Fixed sidebar menu
   - Active route highlighting
   - Notification badges
   - User profile display

10. **Role-Based Access**
    - Operators can create and manage tickets
    - Managers have full access including approvals
    - UI adapts based on user role

## Project Structure

```
recolour-app/
├── backend/
│   ├── server.js          # Express server and API endpoints
│   ├── data.js            # Mock data from provided tickets
│   └── package.json       # Backend dependencies
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── index.js   # API service layer
    │   ├── components/
    │   │   ├── Sidebar.vue    # Navigation sidebar
    │   │   └── Header.vue     # Page header
    │   ├── stores/
    │   │   ├── auth.js        # Authentication store
    │   │   └── tickets.js     # Ticket management store
    │   ├── views/
    │   │   ├── Login.vue           # Login page
    │   │   ├── Dashboard.vue       # Dashboard with KPIs
    │   │   ├── TicketQueue.vue     # Ticket management
    │   │   ├── NewTicket.vue       # Create ticket form
    │   │   ├── ApprovedLibrary.vue # Approved photos
    │   │   └── Partners.vue        # Partner overview
    │   ├── router/
    │   │   └── index.js       # Vue Router configuration
    │   ├── App.vue            # Main app component
    │   ├── main.js            # App entry point
    │   └── style.css          # Global styles
    └── package.json           # Frontend dependencies
```

## API Endpoints

### Authentication
- `POST /api/login` - User login

### Tickets
- `GET /api/tickets` - Get all tickets (with filters)
- `GET /api/tickets/:id` - Get single ticket
- `POST /api/tickets` - Create new ticket
- `PATCH /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket

### Photos
- `GET /api/photos` - Get all photos
- `GET /api/photos/approved` - Get approved photos

### Partners
- `GET /api/partners` - Get all partners
- `GET /api/partners/:id/stats` - Get partner statistics

### Statistics
- `GET /api/stats` - Get dashboard statistics

## Mock Data

The application uses mock data based on the provided ticket files:

### Photos (4 items)
- 15377489_5081878 (from Ticket 1)
- 15377486_5078866 (from Ticket 2)
- 15377488_5078869 (from Ticket 3)
- 15377522_5081887 (from Ticket 4)

### Partners (4 items)
- ColorMaster Studio (Solid Colors specialist)
- Pattern Pro Solutions (AOP & Patterns specialist)
- QuickEdit Graphics (Rush Orders specialist)
- Premium Retouch Co (High-End Projects specialist)

### Tickets (10 pre-loaded items)
Based on the recolour requests from the guideline files including:
- Granita - Solid
- Fuchsia Fedora, AOP Block Libre
- Night Sky, AOP White Dots
- Hedge Green - Solid
- Navy Blazer - Solid

## Troubleshooting

### Port Already in Use

**Backend (Port 3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

**Frontend (Port 5173):**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill -9
```

### CORS Issues

Ensure the backend is running before starting the frontend. The frontend is configured to connect to `http://localhost:3000`.

### Dependencies Not Installing

Try clearing npm cache:
```bash
npm cache clean --force
```

Then reinstall:
```bash
npm install
```

## Technology Stack

### Backend
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **Body Parser** - Request body parsing

### Frontend
- **Vue 3** - Progressive JavaScript framework (Composition API)
- **Vue Router** - Official router for Vue.js
- **Pinia** - State management
- **Axios** - HTTP client
- **Vite** - Build tool and dev server

### Styling
- Custom CSS with CSS variables
- Gradient backgrounds
- Responsive design
- Modern card-based UI

## Next Steps

To extend this application, consider:

1. **File Upload**: Add actual photo upload functionality
2. **Image Preview**: Display actual images instead of placeholders
3. **Real-time Updates**: WebSocket integration for live updates
4. **Database**: Replace mock data with a real database (MongoDB, PostgreSQL)
5. **Authentication**: Implement JWT tokens and password hashing
6. **Email Notifications**: Send emails on status changes
7. **Export**: Add PDF/CSV export functionality
8. **Comments**: Add commenting system on tickets
9. **History**: Track all changes to tickets
10. **Analytics**: Advanced reporting and charts

## Support

For issues or questions about this application, please refer to the README.md file or check the inline code comments.
