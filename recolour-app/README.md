# Recolour Ticket Management System

A full-stack application for managing photo recolouring tickets with partner integration.

## Features

- **Ticket Creation** - Create recolour tickets with photo ID, style, priority, and partner assignment
- **Ticket Queue** - View and manage all tickets with status tracking and filtering
- **Partner Integration** - Simulate sending tickets to partners and track receipt status
- **Approval Workflow** - Approve tickets to store in approved photos library or reject to return to queue
- **Role-Based Access** - Different views for Operators and Managers
- **Dashboard** - KPIs including pending tickets, awaiting approval, and completion metrics
- **Navigation** - Intuitive sidebar with Queue, Approved Library, and Partner Overview

## Tech Stack

- **Frontend**: Vue 3 with Composition API, Vue Router, Pinia (state management)
- **Backend**: Express.js with RESTful API
- **Styling**: Modern CSS with gradients and responsive design

## Project Structure

```
recolour-app/
├── backend/          # Express backend
│   ├── server.js     # Main server file
│   ├── data.js       # Mock data from tickets
│   └── package.json
└── frontend/         # Vue 3 frontend
    ├── src/
    │   ├── components/  # Vue components
    │   ├── views/       # Page views
    │   ├── stores/      # Pinia stores
    │   └── router/      # Vue Router
    └── package.json
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

Backend will run on http://localhost:3000

### Frontend Setup

1. Navigate to frontend directory:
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

Frontend will run on http://localhost:5173

## Default Users

- **Manager**: username: `manager`, password: `manager123`
  - Can create tickets, view queue, approve/reject tickets, access all features
  
- **Operator**: username: `operator`, password: `operator123`
  - Can create tickets, view queue, send to partners (limited approval access)

## API Endpoints

- `POST /api/login` - User authentication
- `GET /api/tickets` - Get all tickets
- `POST /api/tickets` - Create new ticket
- `PATCH /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket
- `GET /api/photos` - Get all photos
- `GET /api/partners` - Get all partners
- `GET /api/stats` - Get dashboard statistics

## Usage

1. **Login** - Use default credentials to log in as Manager or Operator
2. **Dashboard** - View KPIs and quick stats
3. **Create Ticket** - Click "New Ticket" to create a recolour request
4. **Manage Queue** - Filter and manage tickets by status
5. **Send to Partner** - Assign tickets to partners for processing
6. **Approve/Reject** - Managers can approve completed work or reject for revision
7. **View Approved** - Browse the library of approved photos

## Features Implemented

✅ Recolour Ticket Creation with form validation
✅ Ticket Queue with status filters and search
✅ Partner Integration with send/receive simulation
✅ Approval & Storage workflow
✅ Navigation with sidebar menu
✅ Role-based views (Manager/Operator)
✅ Dashboard with KPIs
✅ Responsive design
✅ Mock data based on provided tickets

## Future Enhancements

- File upload for actual photos
- Image preview and comparison
- Real-time notifications
- Export tickets to PDF/CSV
- Advanced analytics and reporting
- Multi-language support
