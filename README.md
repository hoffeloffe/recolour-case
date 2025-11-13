# Recolour Ticket Management System

<div align="center">

![Vue.js](https://img.shields.io/badge/Vue.js-3.3.4-4FC08D?style=flat&logo=vue.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.18.2-000000?style=flat&logo=express&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-16+-339933?style=flat&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

*A modern, full-stack ticket management system for photo recolouring workflows with partner integration, role-based access control, and interactive dashboards.*

[Features](#features) • [Quick Start](#quick-start) • [Documentation](#documentation) • [Tech Stack](#tech-stack) • [Demo Accounts](#login-credentials)

</div>

---

## Overview

This application streamlines the photo recolouring workflow, from initial ticket creation through partner assignment to final approval. Built with **Vue 3** and **Express.js**, it provides an intuitive interface for managing color-matching requests with Pantone integration, canvas-based color selection, and comprehensive tracking.

### Key Highlights

- **Interactive Canvas Color Picker** - Click and drag to select colors directly from photos
- **Partner Integration** - Seamlessly assign and track tickets with external studios
- **Role-Based Access** - Manager and Operator roles with tailored permissions
- **Real-time Dashboard** - Live KPIs with clickable metrics for instant filtering
- **Complete Workflow** - From pending creation to approved library storage
- **Pantone Matching** - Search and assign specific Pantone color codes
- **Edit Capability** - Modify pending tickets while preserving color selections

---

## Features

### Core Functionality
| Feature | Description |
|---------|-------------|
| **Ticket Management** | Create, edit, delete, and track recolouring tickets throughout their lifecycle |
| **Color Selection** | Interactive canvas-based picker with click-and-drag color extraction |
| **Pantone Integration** | Search and match Pantone color codes with autocomplete |
| **Partner Management** | Assign tickets to partner studios and track delivery status |
| **Workflow Tracking** | Complete status flow: Pending → Sent → In Progress → Completed → Approved |
| **Photo Library** | Browse and manage approved photos in a dedicated gallery |
| **Interactive Dashboard** | Real-time statistics with clickable KPI cards for quick navigation |
| **Advanced Filtering** | Filter by status, priority, partner, and search across all fields |

### User Roles

<table>
<tr>
<td width="50%">

**Operator**
- ✅ Create new tickets
- ✅ Edit pending tickets
- ✅ Send to partners
- ✅ Track progress
- ✅ View approved library
- ❌ Approve/reject tickets

</td>
<td width="50%">

**Manager**
- ✅ All Operator capabilities
- ✅ Approve completed tickets
- ✅ Reject and return to pending
- ✅ Full system oversight
- ✅ Partner performance analytics
- ✅ Complete dashboard access

</td>
</tr>
</table>

---

## Tech Stack

### Frontend
```
Vue 3          - Progressive JavaScript framework with Composition API
Vue Router     - Client-side routing with navigation guards
Pinia          - State management (modern Vuex alternative)
Axios          - HTTP client for API communication
Vite           - Lightning-fast build tool and dev server
```

### Backend
```
Node.js        - JavaScript runtime (v16+)
Express        - Minimal and flexible web framework
CORS           - Cross-Origin Resource Sharing enabled
In-Memory DB   - Mock data storage (easy to replace with PostgreSQL/MongoDB)
```

---

## Quick Start

### Prerequisites
- **Node.js** v16 or higher
- **npm** or **yarn**
- Modern web browser (Chrome, Firefox, Edge recommended)

### Installation

<details open>
<summary><b>Option 1: Automated Setup (Windows - Recommended)</b></summary>

```bash
# Navigate to the app directory
cd recolour-app

# Run the setup script
setup.bat
```

The script will:
1. Install backend dependencies
2. Install frontend dependencies
3. Start both servers automatically

</details>

<details>
<summary><b>Option 2: Manual Setup</b></summary>

```bash
# 1. Install Backend Dependencies
cd recolour-app/backend
npm install

# 2. Install Frontend Dependencies
cd ../frontend
npm install

# 3. Start Backend Server (Terminal 1)
cd ../backend
npm start
# Backend runs on http://localhost:3000

# 4. Start Frontend Dev Server (Terminal 2)
cd ../frontend
npm run dev
# Frontend runs on http://localhost:5173
```

</details>

### Access the Application

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:5173 | Main application interface |
| **Backend API** | http://localhost:3000 | RESTful API endpoints |

---

## Login Credentials

Two demo accounts are available for testing:

<table>
<tr>
<td width="50%">

### Manager Account
```
Username: manager
Password: manager123
```
**Full Access:**
- Create & manage tickets
- Approve/reject completed work
- View all analytics
- Manage partners

</td>
<td width="50%">

### Operator Account
```
Username: operator
Password: operator123
```
**Limited Access:**
- Create & manage tickets
- Send to partners
- View ticket queue
- Track progress

</td>
</tr>
</table>

---

## User Guide

### Creating a New Ticket

```
1. Click "New Ticket" in the sidebar
2. Select a photo from the dropdown menu
3. Click and drag on the canvas to select colors from the photo
4. Search and select target Pantone colors
5. Fill in:
   - Style/color request details
   - Description and notes
   - Priority level (High/Medium/Low)
   - Due date
6. Click "Create Ticket"
```

<details>
<summary><b>Pro Tip: Color Selection</b></summary>

- Click and drag on any part of the uploaded photo
- The average color of the selected area is automatically extracted
- Multiple colors can be selected per ticket
- Use the Pantone search to find exact color matches

</details>

### Editing a Ticket

```
1. Navigate to "Ticket Queue"
2. Click on any ticket ID (e.g., TKT012)
3. Modify details (colors are preserved)
4. Click "Update Ticket"
```

**Note:** Only tickets with "Pending" status can be edited.

### Sending Tickets to Partners

```
1. Go to "Ticket Queue"
2. Find a pending ticket
3. Click "Send" button
4. Select partner from dropdown
5. Confirm "Send to Partner"
```

### Approval Workflow (Manager Only)

```
1. Filter tickets by "Completed" status
2. Review the finished work
3. Choose action:
   Approve → Moves to Approved Library
   Reject → Returns to pending for revision
```

### Dashboard Features

**Interactive KPI Cards** - Click to instantly filter the Ticket Queue:
- Pending Tickets
- In Progress
- Completed
- Approved

**Priority Breakdown** - Click priority cards to filter by urgency

**Recent Activity** - Click ticket IDs for quick search

---

## Project Structure

```
recolour-case/
│
├── recolour-app/
│   │
│   ├── backend/                    # Express Backend Server
│   │   ├── data/                      # Mock data & seed files
│   │   │   ├── photos.js              # Sample photo catalog
│   │   │   ├── partners.js            # Partner studio data
│   │   │   ├── pantone.js             # Pantone color codes
│   │   │   └── tickets.js             # Pre-loaded tickets
│   │   ├── server.js                  # Main Express server
│   │   └── package.json               # Backend dependencies
│   │
│   ├── frontend/                   # Vue 3 Frontend App
│   │   ├── src/
│   │   │   ├── api/                   # API service layer
│   │   │   │   └── index.js           # Axios HTTP client
│   │   │   ├── components/            # Reusable components
│   │   │   │   ├── Sidebar.vue        # Navigation sidebar
│   │   │   │   └── Header.vue         # App header
│   │   │   ├── stores/                # Pinia state management
│   │   │   │   ├── auth.js            # Authentication store
│   │   │   │   └── tickets.js         # Ticket management store
│   │   │   ├── views/                 # Page components
│   │   │   │   ├── Login.vue          # Login page
│   │   │   │   ├── Dashboard.vue      # Dashboard with KPIs
│   │   │   │   ├── TicketQueue.vue    # Ticket list view
│   │   │   │   ├── NewTicket.vue      # Create ticket form
│   │   │   │   ├── EditTicket.vue     # Edit ticket form
│   │   │   │   ├── ApprovedLibrary.vue # Approved photos gallery
│   │   │   │   └── Partners.vue       # Partner management
│   │   │   ├── router/                # Vue Router
│   │   │   │   └── index.js           # Route configuration
│   │   │   ├── App.vue                # Root component
│   │   │   ├── main.js                # Application entry
│   │   │   └── style.css              # Global styles
│   │   ├── index.html                 # HTML entry point
│   │   ├── vite.config.js             # Vite configuration
│   │   └── package.json               # Frontend dependencies
│   │
│   ├── setup.bat                      # Windows setup script
│   ├── README.md                      # App documentation
│   └── PROJECT_SUMMARY.md             # Technical overview
│
├── README.md                       # This file
└── Technical description.rtf       # Original requirements
```

---

## Ticket Lifecycle

The system implements a complete workflow from creation to approval:

```mermaid
graph LR
    A[Pending] -->|Send to Partner| B[Sent]
    B -->|Partner Accepts| C[In Progress]
    C -->|Work Complete| D[Completed]
    D -->|Manager Approves| E[Approved Library]
    D -->|Manager Rejects| A
    A -->|Edit| A
```

### Status Descriptions

| Status | Description | Available Actions |
|--------|-------------|-------------------|
| **Pending** | Newly created ticket | Edit, Send, Delete |
| **Sent** | Sent to partner studio | Update status |
| **In Progress** | Partner is working on it | Track progress |
| **Completed** | Work finished, awaiting approval | Approve, Reject |
| **Approved** | Moved to Approved Library | View in library |
| **Rejected** | Returned to pending for revision | Edit, Resend |

---

## Color Selection Feature

The interactive canvas-based color picker provides:

1. **Upload & Display** - View your photo on an interactive canvas
2. **Click & Drag** - Select any area of the photo
3. **Color Extraction** - Automatic average color calculation
4. **Pantone Search** - Find exact Pantone matches with autocomplete
5. **Multiple Colors** - Add as many color selections as needed
6. **Persistence** - Colors are preserved when editing tickets

**Example Workflow:**
```
Upload Photo → Draw Selection → Extract Color → Match Pantone → Save to Ticket
```

---

## Important Notes

| Category | Details |
|----------|---------|
| **Data Storage** | In-memory storage - data resets on server restart |
| **Sessions** | Login required after each page refresh |
| **Sample Data** | Pre-loaded with photos, partners, and tickets |
| **Browser Support** | Chrome, Firefox, Edge (latest versions) |
| **Ports** | Backend: 3000, Frontend: 5173 |
| **Development Mode** | Hot reload enabled on both servers |

---

## Troubleshooting

<details>
<summary><b>Server won't start</b></summary>

**Possible causes:**
- Ports 3000 or 5173 are already in use
- Dependencies not installed
- Node.js version incompatible

**Solutions:**
```bash
# Check if ports are in use
netstat -ano | findstr :3000
netstat -ano | findstr :5173

# Kill process using the port (Windows)
taskkill /PID <PID> /F

# Reinstall dependencies
cd backend && npm install
cd ../frontend && npm install
```

</details>

<details>
<summary><b>Colors not showing in Edit mode</b></summary>

**Solutions:**
- Restart the development server
- Clear browser cache (Ctrl+Shift+Del)
- Check browser console for errors (F12)
- Verify ticket has "Pending" status

</details>

<details>
<summary><b>Can't log in</b></summary>

**Solutions:**
- Verify username and password are correct
- Ensure backend server is running on port 3000
- Check network tab in developer tools (F12)
- Try clearing browser storage

</details>

<details>
<summary><b>CORS errors</b></summary>

**Solutions:**
- Verify backend CORS is enabled
- Check frontend API URL in `api/index.js`
- Ensure backend is running before frontend

</details>

---

## Development

### Backend Development Server

```bash
cd recolour-app/backend

# Standard start
npm start

# Development mode (auto-restart on changes)
npm run dev
```

**Features:**
- Nodemon auto-restart
- Runs on `http://localhost:3000`
- Console logging enabled

### Frontend Development Server

```bash
cd recolour-app/frontend

# Development mode
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

**Features:**
- Vite HMR (Hot Module Replacement)
- Runs on `http://localhost:5173`
- Fast refresh

---

## API Documentation

### Authentication

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| POST | `/api/login` | User authentication | `{ username, password }` |

### Tickets

| Method | Endpoint | Description | Query Params |
|--------|----------|-------------|--------------|
| GET | `/api/tickets` | Get all tickets | `status`, `priority`, `partner`, `search` |
| GET | `/api/tickets/:id` | Get single ticket | - |
| POST | `/api/tickets` | Create new ticket | Ticket object |
| PATCH | `/api/tickets/:id` | Update ticket | Partial ticket object |
| DELETE | `/api/tickets/:id` | Delete ticket | - |

**Example Request:**
```javascript
// Create ticket
POST /api/tickets
{
  "photoId": "15377489_5081878",
  "style": "Granita - Solid",
  "colors": ["#FF5733", "#C70039"],
  "pantone": ["19-1664 TCX"],
  "priority": "High",
  "dueDate": "2024-12-31",
  "description": "Recolour to match brand colors"
}
```

### Photos

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/photos` | Get all available photos |
| GET | `/api/photos/approved` | Get approved photos only |

### Partners

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/partners` | Get all partners |
| GET | `/api/partners/:id` | Get single partner |
| POST | `/api/partners` | Create new partner |
| PATCH | `/api/partners/:id` | Update partner |
| DELETE | `/api/partners/:id` | Delete partner |

### Statistics

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/stats/dashboard` | Get dashboard KPIs and metrics |
| GET | `/api/stats/partners` | Get partner performance stats |

**Example Response:**
```json
{
  "totalTickets": 45,
  "pending": 12,
  "inProgress": 8,
  "completed": 5,
  "approved": 20,
  "byPriority": {
    "high": 10,
    "medium": 20,
    "low": 15
  }
}
```

---

## Features Implemented

✅ **Core Requirements**
- [x] Recolour ticket creation with photo ID and style
- [x] Ticket queue with status tracking
- [x] Partner integration and assignment
- [x] Approval & rejection workflow
- [x] Navigation with sidebar menu

✅ **Enhanced Features**
- [x] Role-based access control (Manager/Operator)
- [x] Interactive dashboard with KPIs
- [x] Canvas-based color picker
- [x] Pantone color matching
- [x] Edit pending tickets
- [x] Advanced filtering and search
- [x] Responsive design
- [x] Real-time statistics

---

## Future Enhancements

### Immediate Improvements
- **File Upload** - Real photo upload functionality
- **Image Preview** - Before/after comparison view
- **Email Notifications** - Status change alerts
- **Database Integration** - PostgreSQL/MongoDB

### Advanced Features
- **Real-time Updates** - WebSocket integration
- **Analytics Dashboard** - Charts and reports
- **Export Functionality** - PDF/CSV export
- **Commenting System** - Ticket discussions
- **Activity Log** - Complete audit trail
- **Internationalization** - Multi-language support
- **Dark Mode** - Theme switching
- **Advanced Search** - Full-text search

---

## Documentation

| Document | Description |
|----------|-------------|
| [README.md](README.md) | Main documentation (this file) |
| [recolour-app/README.md](recolour-app/README.md) | App-specific documentation |
| [recolour-app/PROJECT_SUMMARY.md](recolour-app/PROJECT_SUMMARY.md) | Technical summary & architecture |
| [recolour-app/SETUP.md](recolour-app/SETUP.md) | Detailed setup instructions |
| [recolour-app/QUICK_START.md](recolour-app/QUICK_START.md) | Quick start guide |

---

## Testing

### Manual Testing Checklist

**Authentication:**
- [ ] Login with manager credentials
- [ ] Login with operator credentials
- [ ] Logout functionality
- [ ] Session persistence

**Ticket Management:**
- [ ] Create new ticket with colors
- [ ] Edit pending ticket
- [ ] Delete ticket
- [ ] Send ticket to partner
- [ ] Update ticket status

**Color Selection:**
- [ ] Upload photo to canvas
- [ ] Click and drag to select color
- [ ] Search Pantone colors
- [ ] Add multiple colors
- [ ] Colors persist on edit

**Manager Functions:**
- [ ] Approve completed ticket
- [ ] Reject ticket with reason
- [ ] View approved library
- [ ] Access all dashboard features

**Filtering & Search:**
- [ ] Filter by status
- [ ] Filter by priority
- [ ] Filter by partner
- [ ] Search across fields
- [ ] Click dashboard KPIs to filter

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                         Browser                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Vue 3 Frontend (Port 5173)            │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────┐    │    │
│  │  │  Views   │  │  Router  │  │ Pinia Stores │    │    │
│  │  └─────┬────┘  └────┬─────┘  └──────┬───────┘    │    │
│  │        │            │                │             │    │
│  │        └────────────┴────────────────┘             │    │
│  │                     │                              │    │
│  │              ┌──────▼──────┐                       │    │
│  │              │  API Layer  │                       │    │
│  │              │   (Axios)   │                       │    │
│  │              └──────┬──────┘                       │    │
│  └─────────────────────┼──────────────────────────────┘    │
└────────────────────────┼───────────────────────────────────┘
                         │ HTTP/REST API
                         │
┌────────────────────────▼───────────────────────────────────┐
│               Express Backend (Port 3000)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                  API Endpoints                        │  │
│  │  /api/login  /api/tickets  /api/partners  /api/stats │  │
│  └────────────────────┬─────────────────────────────────┘  │
│                       │                                     │
│                 ┌─────▼──────┐                             │
│                 │   Server   │                             │
│                 │   Logic    │                             │
│                 └─────┬──────┘                             │
│                       │                                     │
│                 ┌─────▼──────┐                             │
│                 │ In-Memory  │                             │
│                 │   Storage  │                             │
│                 └────────────┘                             │
└────────────────────────────────────────────────────────────┘
```

---

## License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2024 Recolour Ticket Management System

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Update documentation as needed
- Test thoroughly before submitting

---

## Support

If you encounter any issues or have questions:

1. **Check the documentation** in the project files
2. **Review troubleshooting section** above
3. **Check browser console** for errors (F12)
4. **Verify setup** by running through installation steps again

---

## Acknowledgments

- **Vue.js Team** - For the amazing frontend framework
- **Express.js Team** - For the lightweight backend framework
- **Vite** - For blazing fast build tooling
- **Pinia** - For intuitive state management
- **Pantone** - For color matching standards

---

## Project Statistics

| Metric | Count |
|--------|-------|
| **Frontend Components** | 7 |
| **Backend Endpoints** | 15+ |
| **User Roles** | 2 |
| **Ticket Statuses** | 6 |
| **Sample Photos** | 4 |
| **Partner Studios** | 4 |
| **Pre-loaded Tickets** | 10 |

---

<div align="center">

**Built with Vue 3 and Express**

[Back to Top](#recolour-ticket-management-system)

---

*Last Updated: November 2024*

</div>
