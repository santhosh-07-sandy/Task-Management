# TaskFlow — Employee Task Management Dashboard

<div align="center">

![TaskFlow Banner](https://img.shields.io/badge/TaskFlow-Employee%20Task%20Dashboard-6366f1?style=for-the-badge&logo=checkmarx&logoColor=white)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![No Dependencies](https://img.shields.io/badge/Dependencies-Zero%20Install-10b981?style=flat-square)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

**A fully-featured, zero-dependency employee task management dashboard built with vanilla HTML, CSS, and JavaScript.**

[Features](#-features) · [Screenshots](#-screenshots) · [Getting Started](#-getting-started) · [Usage Guide](#-usage-guide) · [Project Structure](#-project-structure) · [Tech Stack](#-tech-stack)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Usage Guide](#-usage-guide)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Data Persistence](#-data-persistence)
- [Keyboard Shortcuts](#-keyboard-shortcuts)
- [Browser Support](#-browser-support)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**TaskFlow** is a premium, dark-mode employee task management dashboard that helps teams track work assignments, monitor progress, and visualize productivity — all without a backend, server, or installation.

It runs entirely in the browser using the browser's built-in **LocalStorage API**, making it instantly portable: just open `index.html` and start managing your team.

> 💡 Pre-loaded with **12 demo tasks** and **5 sample employees** so you can explore all features immediately.

---

## ✨ Features

### 👥 Employee Management
- Add employees with **name**, **role**, **department**, and **email**
- Edit or delete employees at any time
- Per-employee stats card showing **Total / Pending / Active / Done** task counts
- Visual **completion progress bar** per employee
- Department badge (Engineering, Design, Marketing, HR, Finance, Operations)

### 📋 Task Management
- Assign tasks to any employee
- Set **task name**, **description**, **priority**, **status**, and **due date**
- **One-click status cycling** — click any status badge to advance it
- Overdue tasks are highlighted with a ⚠ warning indicator
- Full **edit and delete** support for every task

### 📊 Status Tracking
| Status | Meaning |
|--------|---------|
| 🟡 **Pending** | Task has been assigned but not started |
| 🔵 **Working** | Task is actively being worked on |
| 🟢 **Completed** | Task has been finished |

### 🎛 Dashboard Summary
- Live animated counters for **Total**, **Pending**, **In Progress**, and **Completed** tasks
- **Completion percentage** badge updated in real time
- **Recent tasks** table showing the 5 most recently created tasks

### 🔍 Filtering & Search
- Filter tasks by **Employee Name**
- Filter tasks by **Status** (Pending / Working / Completed)
- Filter tasks by **Priority** (High / Medium / Low)
- Free-text **search** across task name and description
- **Clear All** button to reset all filters instantly

### 📈 Analytics (Bonus — Chart.js)
Four interactive charts powered by Chart.js v4:

| Chart | Type | Description |
|-------|------|-------------|
| Status Distribution | Doughnut | Visual split of Pending / Working / Completed |
| Priority Breakdown | Bar | Count of High / Medium / Low priority tasks |
| Employee Performance | Horizontal Bar | Total vs. Completed tasks per employee |
| Completion Rate | Polar Area | Percentage completion rate per employee |

### 💾 LocalStorage Persistence
- All employee and task data is saved automatically
- Data survives page refreshes, tab closes, and browser restarts
- No account, login, or internet connection required

### 🎨 Premium UI/UX
- Deep dark-mode design with indigo/violet accent colors
- Smooth entry animations and hover micro-interactions
- Animated number counters on the dashboard
- Toast notification system for all CRUD actions
- Responsive sidebar with hamburger menu (mobile-friendly)
- XSS-safe rendering on all user inputs

---

## 🖼 Screenshots

### Dashboard Overview
> Live summary cards, status doughnut chart, and stacked bar chart showing tasks per employee.

```
┌─────────────────────────────────────────────────────────────────┐
│  TaskFlow                              🕐 Mon, May 5   + New Task│
├──────────┬──────────────────────────────────────────────────────┤
│          │  [12 Total]  [5 Pending]  [4 Working]  [3 Completed] │
│ Dashboard│                                                        │
│ Employees│  [Status Donut Chart]   [Tasks per Employee Bar]      │
│ Tasks    │                                                        │
│ Analytics│  Recent Tasks Table                                    │
│          │  #  Task Name       Assigned To  Priority  Status  Due│
│ [TF]     │  1  Design Mock...  Cara Singh   🔴 High   🟢 Done    │
│ Admin    │  2  REST API...     Bob Martinez 🔴 High   🔵 Work    │
└──────────┴──────────────────────────────────────────────────────┘
```

### Employees Section
> Grid of employee cards with stats and action buttons.

### Tasks Section
> Full filterable/searchable tasks table with color-coded priority and status badges.

### Analytics Section
> Four Chart.js visualizations for team performance insights.

---

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Edge, Safari)
- No Node.js, no npm, no build step — **zero installation required**

### Installation

**Option 1 — Direct Open**
```bash
# Simply double-click index.html, or right-click → Open With → Browser
```

**Option 2 — Clone & Open**
```bash
git clone https://github.com/your-username/taskflow-dashboard.git
cd taskflow-dashboard

# Open in browser
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

**Option 3 — Local Dev Server (optional)**

If you want live reload during development:
```bash
# Using Python
python -m http.server 8080

# Using Node.js (npx)
npx serve .

# Using VS Code
# Install "Live Server" extension → Right-click index.html → "Open with Live Server"
```

Then visit: `http://localhost:8080`

> ⚠️ **Note:** Some browsers restrict `localStorage` access when opening `file://` URLs directly. If you encounter issues, use Option 3 (local dev server) or use Google Chrome which handles this correctly.

---

## 📖 Usage Guide

### Adding an Employee
1. Click **"Employees"** in the sidebar
2. Click the **"+ Add Employee"** button
3. Fill in: Full Name, Role/Position, Department, Email (optional)
4. Click **"Add Employee"** — the card appears instantly

### Assigning a Task
1. Click **"+ New Task"** in the top bar (or go to Tasks → Assign Task)
2. Fill in the task details:
   - **Task Name** — brief title
   - **Description** — optional context
   - **Assign To** — select an employee from the dropdown
   - **Priority** — High / Medium / Low
   - **Status** — Pending / Working / Completed
   - **Due Date** — defaults to 7 days from today
3. Click **"Assign Task"**

### Updating Task Status
**Method 1 — Quick Cycle:** Click any status badge in the Tasks table to cycle it forward:
> `Pending → Working → Completed → Pending`

**Method 2 — Edit Modal:** Click the ✏️ edit icon → change the Status dropdown → Save

### Filtering Tasks
Use the filter bar at the top of the Tasks section:
- **Filter by Employee** — shows only that employee's tasks
- **Filter by Status** — shows only tasks with the chosen status
- **Filter by Priority** — shows only High / Medium / Low tasks
- **Search** — type any keyword to search task names and descriptions
- **Clear** — resets all filters at once

### Deleting Data
- Click the 🗑️ delete icon on any task row or employee card
- A confirmation modal appears before deletion
- Deleting an employee also removes all their tasks

---

## 📁 Project Structure

```
Task Management/
│
├── index.html        # App shell — HTML structure, sidebar, sections, modals
├── style.css         # Complete design system — tokens, layout, components
├── app.js            # All application logic
└── README.md         # This file
```

### `index.html`
- Sidebar navigation (Dashboard / Employees / Tasks / Analytics)
- 4 content sections (shown/hidden by JS)
- Employee modal, Task modal, Confirm Delete modal
- Toast notification container
- Chart.js CDN script tag

### `style.css`
- CSS custom properties (design tokens) for colors, spacing, and shadows
- Dark-mode component styles: stat cards, tables, charts, modals, badges
- Responsive breakpoints at 1200px, 900px, and 600px
- Micro-animation keyframes (fadeUp, slideInRight, pulseShadow)

### `app.js`
| Section | Responsibility |
|---------|---------------|
| Data Layer | `getData / setData` — LocalStorage read/write |
| Utilities | `uid`, `initials`, `formatDate`, `isOverdue`, `escHtml` |
| Navigation | `showSection` — section switching + page title updates |
| Modals | `openModal / closeModal` — backdrop + focus management |
| Employee CRUD | `saveEmployee`, `deleteEmployee`, `renderEmployeeGrid` |
| Task CRUD | `saveTask`, `deleteTask`, `cycleStatus`, `renderTasksTable` |
| Filters | `getFilteredTasks`, `clearFilters` |
| Dashboard | `refreshDashboard`, `animateCounter` |
| Charts | `renderDashboardCharts`, `renderAnalyticsCharts` |
| Demo Data | `seedDemoData` — pre-loads 5 employees + 12 tasks on first visit |

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **HTML5** | — | Semantic app structure, ARIA attributes |
| **CSS3** | — | Custom properties, Grid, Flexbox, animations |
| **Vanilla JavaScript** | ES2020+ | All logic, DOM manipulation, LocalStorage |
| **[Chart.js](https://www.chartjs.org/)** | v4.4.3 (CDN) | Interactive, animated charts |
| **[Google Fonts — Inter](https://fonts.google.com/specimen/Inter)** | — | Crisp modern typography |

No frameworks. No build tools. No package managers. Pure web platform.

---

## 💾 Data Persistence

TaskFlow uses the browser's **Web Storage API (`localStorage`)** to persist all data.

| Key | Contents |
|-----|---------|
| `taskflow_employees` | JSON array of employee objects |
| `taskflow_tasks` | JSON array of task objects |

### Employee Object Schema
```json
{
  "id":        "lr3xk9abc",
  "name":      "Alice Johnson",
  "role":      "Frontend Developer",
  "dept":      "Engineering",
  "email":     "alice@company.com",
  "createdAt": 1714900000000
}
```

### Task Object Schema
```json
{
  "id":         "m7yz2defg",
  "name":       "Design Homepage Mockup",
  "desc":       "Create hi-fi mockup for the landing page",
  "employeeId": "lr3xk9abc",
  "priority":   "High",
  "status":     "Completed",
  "due":        "2026-05-10",
  "createdAt":  1714900000000
}
```

> **To reset all data:** Open browser DevTools → Application tab → Local Storage → delete the two `taskflow_*` keys, then refresh the page.

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Esc` | Close any open modal |

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Opera 76+ | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 🔧 Customization

### Change the Color Scheme
Edit the CSS variables at the top of `style.css`:
```css
:root {
  --accent:     #6366f1;  /* Primary accent (indigo) */
  --completed:  #10b981;  /* Green for completed status */
  --working:    #3b82f6;  /* Blue for in-progress */
  --pending:    #f59e0b;  /* Amber for pending */
  --bg-base:    #0d0f1a;  /* Darkest background */
}
```

### Add a New Department
In `index.html`, find the `<select id="empDept">` element and add an `<option>`:
```html
<option value="Legal">Legal</option>
```

### Add a New Priority Level
1. Add the option in `index.html` (`taskPriority` and `filterPriority` selects)
2. Add a CSS badge class in `style.css`:
   ```css
   .badge-critical { color: #ff0066; background: rgba(255,0,102,0.12); }
   ```
3. Handle it in `app.js` `renderTasksTable()` function

### Disable Demo Data
To start with a blank slate, remove or comment out this line in `app.js`:
```js
// seedDemoData();
```

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository
2. **Create** your feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Commit** your changes:
   ```bash
   git commit -m "feat: add your feature description"
   ```
4. **Push** to your branch:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Open a **Pull Request**

### Ideas for Contribution
- [ ] Export tasks to CSV / PDF
- [ ] Drag-and-drop Kanban board view
- [ ] Task comments / notes system
- [ ] Email notifications (using EmailJS)
- [ ] Dark / Light theme toggle
- [ ] Task tags / labels
- [ ] Import/export full data as JSON backup
- [ ] Deadline reminder alerts

---

## 📄 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2026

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
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

<div align="center">

Built with ❤️ using pure HTML, CSS, and JavaScript.

**[⬆ Back to Top](#taskflow--employee-task-management-dashboard)**

</div>
#   T a s k - M a n a g e m e n t  
 