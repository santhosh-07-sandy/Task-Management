<div align="center">

# 📋 TaskFlow — Employee Task Management Dashboard

<br/>

![TaskFlow](https://img.shields.io/badge/TaskFlow-Task%20Dashboard-6366f1?style=for-the-badge&logoColor=white)
&nbsp;
![Status](https://img.shields.io/badge/Status-Live-10b981?style=for-the-badge)
&nbsp;
![License](https://img.shields.io/badge/License-MIT-f59e0b?style=for-the-badge)

<br/>

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
&nbsp;
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
&nbsp;
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=flat&logo=javascript&logoColor=black)
&nbsp;
![Chart.js](https://img.shields.io/badge/Chart.js-v4.4.3-FF6384?style=flat&logo=chart.js&logoColor=white)
&nbsp;
![No Install](https://img.shields.io/badge/Install-Zero-10b981?style=flat)

<br/>

**A premium, dark-mode employee task management dashboard — no backend, no install, just open and go.**

<br/>

[✨ Features](#-features) &nbsp;·&nbsp; [🚀 Getting Started](#-getting-started) &nbsp;·&nbsp; [📖 Usage](#-usage-guide) &nbsp;·&nbsp; [📁 Project Structure](#-project-structure) &nbsp;·&nbsp; [🤝 Contributing](#-contributing)

<br/>

</div>

---

## 🌟 Overview

**TaskFlow** is a fully-featured employee task management dashboard built with **pure HTML, CSS, and JavaScript** — no frameworks, no npm, no build step.

It uses the browser's built-in **LocalStorage API** so all your data persists automatically across sessions. Just open `index.html` in any modern browser and you're ready to manage your team.

> 💡 Comes pre-loaded with **5 demo employees** and **12 sample tasks** so you can explore every feature immediately.

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 👥 Employee Management
- Add employees with name, role, department & email
- Edit or delete employees anytime
- Per-employee stats: Total / Pending / Active / Done
- Visual completion progress bar on each card
- Department badge labels

</td>
<td width="50%">

### 📋 Task Management
- Assign tasks to any employee
- Set name, description, priority, status & due date
- One-click status cycling (click any badge)
- Overdue tasks highlighted with ⚠ alert
- Full edit & delete support

</td>
</tr>
<tr>
<td width="50%">

### 📊 Dashboard Summary
- Live animated stat counters
- Completion percentage badge
- Recent 5 tasks quick-view table
- Interactive Chart.js visualisations

</td>
<td width="50%">

### 🔍 Filtering & Search
- Filter by Employee, Status, or Priority
- Free-text search across task name & description
- One-click **Clear All** filters
- Instant results — no page reload

</td>
</tr>
</table>

---

## 📊 Task Status System

| Badge | Status | Meaning |
|-------|--------|---------|
| 🟡 **Pending** | Not started | Task assigned, awaiting action |
| 🔵 **Working** | In progress | Actively being worked on |
| 🟢 **Completed** | Done | Task finished successfully |

> **Tip:** Click any status badge in the Tasks table to cycle it instantly → `Pending → Working → Completed`

---

## 📈 Analytics Charts

Four live Chart.js charts on the Analytics page:

| Chart | Type | What it Shows |
|-------|------|--------------|
| Status Distribution | 🍩 Doughnut | Split of Pending / Working / Completed |
| Priority Breakdown | 📊 Bar | Count of High / Medium / Low tasks |
| Employee Performance | 📉 Horizontal Bar | Total vs. Completed per employee |
| Completion Rate | 🎯 Polar Area | % completion rate per employee |

---

## 🚀 Getting Started

### Prerequisites
- Any modern browser (Chrome, Firefox, Edge, Safari)
- **No Node.js, no npm, no installation needed**

### Quick Start

**Option 1 — Direct Open (Simplest)**
```
Double-click index.html  →  Opens in your default browser
```

**Option 2 — Clone & Open**
```bash
git clone https://github.com/santhosh-07-sandy/Task-Management.git
cd Task-Management
```
Then open `index.html` in your browser:
```bash
start index.html      # Windows
open index.html       # macOS
xdg-open index.html   # Linux
```

**Option 3 — Local Dev Server** *(recommended for development)*
```bash
# Python
python -m http.server 8080

# Node.js
npx serve .

# VS Code → Install "Live Server" → Right-click index.html → Open with Live Server
```
Then visit: **http://localhost:8080**

> ⚠️ If `localStorage` doesn't work when opening via `file://`, use Option 3 or Chrome browser.

---

## 📖 Usage Guide

### ➕ Add an Employee
1. Click **Employees** in the sidebar
2. Click **+ Add Employee**
3. Enter Full Name, Role, Department, Email
4. Click **Add Employee**

### 📌 Assign a Task
1. Click **+ New Task** in the top bar
2. Fill in Task Name, Description, Employee, Priority, Status, Due Date
3. Click **Assign Task**

### 🔄 Update Task Status
- **Quick:** Click the status badge in the table to cycle it forward
- **Full edit:** Click the ✏️ icon → update Status → Save

### 🔍 Filter Tasks
Use the filter bar on the **Tasks** page:
- Select an employee, status, or priority from the dropdowns
- Type in the search box for keyword search
- Click **Clear** to reset all filters

### 🗑️ Delete Records
- Click the 🗑️ icon on any task or employee card
- Confirm in the popup dialog
- *Deleting an employee removes all their tasks*

---

## 📁 Project Structure

```
Task-Management/
├── index.html      ← App shell: sidebar, sections, modals, chart canvas
├── style.css       ← Design system: dark theme, layout, components, animations
├── app.js          ← All logic: CRUD, charts, LocalStorage, filters, demo data
└── README.md       ← This file
```

### `app.js` — Module Breakdown

| Function Group | Key Functions |
|----------------|--------------|
| **Data Layer** | `getData()`, `setData()`, `saveAll()` |
| **Utilities** | `uid()`, `initials()`, `formatDate()`, `isOverdue()`, `escHtml()` |
| **Navigation** | `showSection()`, `toggleSidebar()` |
| **Modals** | `openModal()`, `closeModal()` |
| **Employees** | `saveEmployee()`, `deleteEmployee()`, `renderEmployeeGrid()` |
| **Tasks** | `saveTask()`, `deleteTask()`, `cycleStatus()`, `renderTasksTable()` |
| **Filters** | `getFilteredTasks()`, `clearFilters()` |
| **Dashboard** | `refreshDashboard()`, `animateCounter()` |
| **Charts** | `renderDashboardCharts()`, `renderAnalyticsCharts()` |
| **Demo Data** | `seedDemoData()` — runs once on first visit |

---

## 🛠️ Tech Stack

| Technology | Version | Role |
|------------|---------|------|
| HTML5 | — | Semantic structure, ARIA accessibility |
| CSS3 | — | Grid, Flexbox, custom properties, animations |
| JavaScript | ES2020+ | All logic, DOM, LocalStorage |
| [Chart.js](https://www.chartjs.org/) | v4.4.3 | 4 interactive animated charts (CDN) |
| [Google Fonts – Inter](https://fonts.google.com/specimen/Inter) | — | Modern typography |

**Zero frameworks. Zero build tools. Zero package managers.**

---

## 💾 Data Storage

All data is stored in `localStorage` under two keys:

| Key | Data |
|-----|------|
| `taskflow_employees` | Array of employee objects |
| `taskflow_tasks` | Array of task objects |

<details>
<summary><strong>📐 Data Schemas (click to expand)</strong></summary>

**Employee**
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

**Task**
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

</details>

> **Reset all data:** DevTools → Application → Local Storage → delete `taskflow_employees` and `taskflow_tasks` → refresh.

---

## 🔧 Customisation

### Change Accent Color
Edit `style.css` root variables:
```css
:root {
  --accent:    #6366f1;  /* indigo — change to any color */
  --completed: #10b981;  /* green */
  --working:   #3b82f6;  /* blue */
  --pending:   #f59e0b;  /* amber */
}
```

### Start with a Blank Slate
Comment out the seed call in `app.js`:
```js
// seedDemoData();
```

### Add a Department
In `index.html` → `<select id="empDept">`:
```html
<option value="Legal">Legal</option>
```

---

## 🌐 Browser Support

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 90+ | ✅ Full |
| Firefox | 88+ | ✅ Full |
| Edge | 90+ | ✅ Full |
| Safari | 14+ | ✅ Full |
| Opera | 76+ | ✅ Full |
| IE 11 | — | ❌ Not supported |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repo
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'feat: add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

### 💡 Contribution Ideas
- [ ] Export tasks to CSV / PDF
- [ ] Kanban drag-and-drop board view
- [ ] Task comments & activity log
- [ ] Light / Dark theme toggle
- [ ] JSON import/export for data backup
- [ ] Deadline reminder browser notifications
- [ ] Task tags & colour labels
- [ ] Email notifications via EmailJS

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Made with ❤️ using pure **HTML · CSS · JavaScript**

⭐ Star this repo if you found it useful!

**[⬆ Back to Top](#-taskflow--employee-task-management-dashboard)**

</div>