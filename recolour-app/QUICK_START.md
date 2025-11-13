# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

Open PowerShell in the `recolour-app` directory and run:

```powershell
.\setup.bat
```

This will automatically:
- Install all backend dependencies
- Install all frontend dependencies
- Start both servers

### Step 2: Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

### Step 3: Login

Use one of these demo accounts:

**Manager (Full Access)**
```
Username: manager
Password: manager123
```

**Operator (Limited Access)**
```
Username: operator
Password: operator123
```

---

## 📋 Quick Feature Guide

### As an Operator

1. **Create a Ticket**
   - Click "New Ticket" in sidebar
   - Select photo from dropdown
   - Enter style/color (e.g., "Granita - Solid")
   - Add description and set priority
   - Click "Create Ticket"

2. **Send to Partner**
   - Go to "Ticket Queue"
   - Find a pending ticket
   - Click "📤 Send to Partner"
   - Select partner from modal
   - Click "Send"

3. **Update Status**
   - Sent → Click "⏳ Mark In Progress"
   - In Progress → Click "✅ Mark Completed"

### As a Manager

All operator features, plus:

4. **Approve/Reject Tickets**
   - Go to "Ticket Queue"
   - Filter by "Completed" status
   - Click "✅ Approve" or "❌ Reject"
   - Approved tickets go to Approved Library

5. **View Approved Library**
   - Click "Approved Library" in sidebar
   - Search approved photos
   - View details and download

6. **Monitor Partners**
   - Click "Partners" in sidebar
   - View partner statistics
   - Assign tickets to specific partners

---

## 🎯 Common Tasks

### Create a New Ticket
1. Sidebar → "New Ticket"
2. Fill form → Submit
3. Ticket appears in queue

### Filter Tickets
1. Go to "Ticket Queue"
2. Use filters at top:
   - Status dropdown
   - Priority dropdown
   - Partner dropdown
   - Search box

### Send Ticket to Partner
1. Find pending ticket
2. Click "Send to Partner"
3. Choose partner → Send

### Approve Completed Work (Manager Only)
1. Filter by "Completed" status
2. Review ticket
3. Click "Approve" or "Reject"

---

## 📊 Understanding the Dashboard

### KPI Cards
- **Pending Tickets**: Awaiting partner assignment
- **In Progress**: Currently being worked on
- **Awaiting Approval**: Completed, needs manager review
- **Approved Photos**: Successfully completed

### Priority Breakdown
Visual representation of high/medium/low priority tickets

### Status Overview
Count of tickets in each status

### Recent Activity
Latest 5 tickets created

### Quick Actions
Shortcuts to common tasks

---

## 🔧 Troubleshooting

### Servers Won't Start

**Check if ports are in use:**
```powershell
netstat -ano | findstr :3000
netstat -ano | findstr :5173
```

**Kill processes if needed:**
```powershell
taskkill /PID <PID> /F
```

### Can't Login

- Check backend is running (localhost:3000)
- Check frontend is running (localhost:5173)
- Try credentials again (case-sensitive)

### Changes Not Appearing

- Refresh the page (F5)
- Check browser console for errors
- Restart servers if needed

---

## 💡 Tips

1. **Use Filters**: Quickly find tickets using status/priority filters
2. **Search**: Use search box for photo IDs or styles
3. **Priority**: Set high priority for urgent tickets
4. **Dashboard**: Check dashboard regularly for overview
5. **Notes**: Add notes to tickets for important information

---

## 🎨 Sample Data

### Available Photos
- 15377489_5081878
- 15377486_5078866
- 15377488_5078869
- 15377522_5081887

### Sample Styles
- Granita - Solid
- Fuchsia Fedora, AOP Block Libre
- Night Sky, AOP White Dots
- Hedge Green - Solid
- Navy Blazer - Solid

### Partners
- ColorMaster Studio (Solid Colors)
- Pattern Pro Solutions (AOP & Patterns)
- QuickEdit Graphics (Rush Orders)
- Premium Retouch Co (High-End Projects)

---

## 📱 Keyboard Shortcuts

- `Ctrl + R`: Refresh page
- `F5`: Reload application
- `F12`: Open developer tools

---

## 🆘 Need Help?

1. Check **SETUP.md** for detailed setup instructions
2. Read **PROJECT_SUMMARY.md** for technical details
3. Review **README.md** for project overview

---

## ✨ Enjoy Using Recolour!

You're all set! Start creating tickets and managing your recolour workflow.

**Default URLs:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
