/* =====================================================
   TASKFLOW — EMPLOYEE TASK MANAGEMENT DASHBOARD
   app.js — All logic, LocalStorage, Charts
   ===================================================== */

'use strict';

// ──────────────────────────────────────────────
// DATA LAYER
// ──────────────────────────────────────────────
const LS_EMP  = 'taskflow_employees';
const LS_TASK = 'taskflow_tasks';

function getData(key) {
  try { return JSON.parse(localStorage.getItem(key)) || []; }
  catch { return []; }
}
function setData(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

let employees = getData(LS_EMP);
let tasks     = getData(LS_TASK);

function saveAll() {
  setData(LS_EMP,  employees);
  setData(LS_TASK, tasks);
}

// ──────────────────────────────────────────────
// UTILITIES
// ──────────────────────────────────────────────
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function initials(name = '') {
  return name.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function isOverdue(dateStr) {
  if (!dateStr) return false;
  return new Date(dateStr + 'T23:59:59') < new Date();
}

function getEmployeeName(id) {
  const e = employees.find(e => e.id === id);
  return e ? e.name : 'Unknown';
}

// ──────────────────────────────────────────────
// CLOCK
// ──────────────────────────────────────────────
function updateClock() {
  const el = document.getElementById('topbarClock');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}
setInterval(updateClock, 1000);
updateClock();

// ──────────────────────────────────────────────
// NAVIGATION
// ──────────────────────────────────────────────
const sectionTitles = {
  dashboard: 'Dashboard Overview',
  employees: 'Employee Management',
  tasks:     'Task Board',
  analytics: 'Analytics & Reports'
};

function showSection(name, navEl) {
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const section = document.getElementById('section-' + name);
  if (section) section.classList.add('active');
  if (navEl)   navEl.classList.add('active');

  document.getElementById('pageTitle').textContent = sectionTitles[name] || name;

  if (name === 'dashboard')  refreshDashboard();
  if (name === 'tasks')      renderTasksTable();
  if (name === 'employees')  renderEmployeeGrid();
  if (name === 'analytics')  renderAnalyticsCharts();
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ──────────────────────────────────────────────
// MODALS
// ──────────────────────────────────────────────
let currentModal = null;

function openModal(type, editId) {
  closeModal();
  const backdrop = document.getElementById('modalBackdrop');
  backdrop.classList.add('show');

  if (type === 'employee') {
    populateEmployeeModal(editId);
    currentModal = document.getElementById('employeeModal');
  } else if (type === 'task') {
    populateTaskModal(editId);
    currentModal = document.getElementById('taskModal');
  } else if (type === 'confirm') {
    currentModal = document.getElementById('confirmModal');
  }

  if (currentModal) {
    currentModal.classList.add('show');
    // focus first input
    setTimeout(() => {
      const first = currentModal.querySelector('input:not([type=hidden]), select');
      if (first) first.focus();
    }, 100);
  }
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('show');
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('show'));
  currentModal = null;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ──────────────────────────────────────────────
// EMPLOYEE CRUD
// ──────────────────────────────────────────────
function populateEmployeeModal(editId) {
  const form = document.getElementById('employeeForm');
  form.reset();
  document.getElementById('empEditId').value = '';
  document.getElementById('empModalTitle').textContent = 'Add Employee';
  document.getElementById('empSubmitBtn').textContent   = 'Add Employee';

  if (editId) {
    const emp = employees.find(e => e.id === editId);
    if (!emp) return;
    document.getElementById('empEditId').value = emp.id;
    document.getElementById('empName').value   = emp.name;
    document.getElementById('empRole').value   = emp.role;
    document.getElementById('empDept').value   = emp.dept || 'Engineering';
    document.getElementById('empEmail').value  = emp.email || '';
    document.getElementById('empModalTitle').textContent = 'Edit Employee';
    document.getElementById('empSubmitBtn').textContent   = 'Save Changes';
  }
}

function saveEmployee(e) {
  e.preventDefault();
  const id    = document.getElementById('empEditId').value;
  const name  = document.getElementById('empName').value.trim();
  const role  = document.getElementById('empRole').value.trim();
  const dept  = document.getElementById('empDept').value;
  const email = document.getElementById('empEmail').value.trim();

  if (id) {
    const idx = employees.findIndex(em => em.id === id);
    if (idx !== -1) {
      employees[idx] = { ...employees[idx], name, role, dept, email };
      showToast('Employee updated successfully!', 'success');
    }
  } else {
    employees.push({ id: uid(), name, role, dept, email, createdAt: Date.now() });
    showToast(`${name} added as employee.`, 'success');
  }
  saveAll();
  closeModal();
  renderEmployeeGrid();
  populateEmployeeSelects();
  refreshDashboard();
}

function deleteEmployee(id) {
  const emp = employees.find(e => e.id === id);
  if (!emp) return;
  document.getElementById('confirmMsg').textContent =
    `Delete employee "${emp.name}"? Their tasks will also be removed.`;
  document.getElementById('confirmDeleteBtn').onclick = () => {
    employees = employees.filter(e => e.id !== id);
    tasks     = tasks.filter(t => t.employeeId !== id);
    saveAll();
    closeModal();
    renderEmployeeGrid();
    populateEmployeeSelects();
    renderTasksTable();
    refreshDashboard();
    showToast(`${emp.name} removed.`, 'info');
  };
  openModal('confirm');
}

// ──────────────────────────────────────────────
// RENDER EMPLOYEE GRID
// ──────────────────────────────────────────────
function renderEmployeeGrid() {
  const grid  = document.getElementById('employeeGrid');
  const empty = document.getElementById('employeeEmpty');
  grid.innerHTML = '';

  if (employees.length === 0) {
    empty.classList.add('show');
    return;
  }
  empty.classList.remove('show');

  employees.forEach(emp => {
    const empTasks     = tasks.filter(t => t.employeeId === emp.id);
    const total        = empTasks.length;
    const completed    = empTasks.filter(t => t.status === 'Completed').length;
    const pending      = empTasks.filter(t => t.status === 'Pending').length;
    const working      = empTasks.filter(t => t.status === 'Working').length;
    const pct          = total > 0 ? Math.round((completed / total) * 100) : 0;

    const card = document.createElement('div');
    card.className = 'employee-card';
    card.innerHTML = `
      <div class="emp-card-header">
        <div class="emp-avatar">${initials(emp.name)}</div>
        <div class="emp-info">
          <div class="emp-name" title="${escHtml(emp.name)}">${escHtml(emp.name)}</div>
          <div class="emp-role">${escHtml(emp.role)}</div>
        </div>
      </div>
      <div class="emp-stats">
        <div class="emp-stat">
          <div class="emp-stat-val">${total}</div>
          <div class="emp-stat-lbl">Total</div>
        </div>
        <div class="emp-stat">
          <div class="emp-stat-val" style="color:var(--pending)">${pending}</div>
          <div class="emp-stat-lbl">Pending</div>
        </div>
        <div class="emp-stat">
          <div class="emp-stat-val" style="color:var(--working)">${working}</div>
          <div class="emp-stat-lbl">Active</div>
        </div>
        <div class="emp-stat">
          <div class="emp-stat-val" style="color:var(--completed)">${completed}</div>
          <div class="emp-stat-lbl">Done</div>
        </div>
      </div>
      <div class="emp-progress-bar">
        <div class="emp-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="emp-progress-lbl">${pct}% completion rate</div>
      <div class="emp-card-footer">
        <span class="dept-badge">${escHtml(emp.dept || 'Engineering')}</span>
        <div class="emp-actions">
          <button class="icon-btn success" onclick="openModal('task')" title="Assign Task">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
          <button class="icon-btn" onclick="openModal('employee', '${emp.id}')" title="Edit">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
          </button>
          <button class="icon-btn danger" onclick="deleteEmployee('${emp.id}')" title="Delete">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
              <path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
            </svg>
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ──────────────────────────────────────────────
// TASK CRUD
// ──────────────────────────────────────────────
function populateTaskModal(editId) {
  const form = document.getElementById('taskForm');
  form.reset();
  document.getElementById('taskEditId').value = '';
  document.getElementById('taskModalTitle').textContent = 'Assign New Task';
  document.getElementById('taskSubmitBtn').textContent  = 'Assign Task';

  // Set default due date to 7 days from now
  const d = new Date();
  d.setDate(d.getDate() + 7);
  document.getElementById('taskDue').value = d.toISOString().split('T')[0];

  populateEmployeeSelects();

  if (editId) {
    const task = tasks.find(t => t.id === editId);
    if (!task) return;
    document.getElementById('taskEditId').value    = task.id;
    document.getElementById('taskName').value      = task.name;
    document.getElementById('taskDesc').value      = task.desc || '';
    document.getElementById('taskEmployee').value  = task.employeeId;
    document.getElementById('taskPriority').value  = task.priority;
    document.getElementById('taskStatus').value    = task.status;
    document.getElementById('taskDue').value       = task.due || '';
    document.getElementById('taskModalTitle').textContent = 'Edit Task';
    document.getElementById('taskSubmitBtn').textContent  = 'Save Changes';
  }
}

function saveTask(e) {
  e.preventDefault();
  const id         = document.getElementById('taskEditId').value;
  const name       = document.getElementById('taskName').value.trim();
  const desc       = document.getElementById('taskDesc').value.trim();
  const employeeId = document.getElementById('taskEmployee').value;
  const priority   = document.getElementById('taskPriority').value;
  const status     = document.getElementById('taskStatus').value;
  const due        = document.getElementById('taskDue').value;

  if (!employeeId) {
    showToast('Please select an employee.', 'error');
    return;
  }

  if (id) {
    const idx = tasks.findIndex(t => t.id === id);
    if (idx !== -1) {
      tasks[idx] = { ...tasks[idx], name, desc, employeeId, priority, status, due };
      showToast('Task updated!', 'success');
    }
  } else {
    tasks.push({ id: uid(), name, desc, employeeId, priority, status, due, createdAt: Date.now() });
    showToast(`Task "${name}" assigned to ${getEmployeeName(employeeId)}.`, 'success');
  }
  saveAll();
  closeModal();
  renderTasksTable();
  renderEmployeeGrid();
  refreshDashboard();
}

function deleteTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  document.getElementById('confirmMsg').textContent =
    `Delete task "${task.name}"? This action cannot be undone.`;
  document.getElementById('confirmDeleteBtn').onclick = () => {
    tasks = tasks.filter(t => t.id !== id);
    saveAll();
    closeModal();
    renderTasksTable();
    refreshDashboard();
    renderEmployeeGrid();
    showToast('Task deleted.', 'info');
  };
  openModal('confirm');
}

function quickStatusUpdate(taskId, newStatus) {
  const idx = tasks.findIndex(t => t.id === taskId);
  if (idx === -1) return;
  tasks[idx].status = newStatus;
  saveAll();
  renderTasksTable();
  refreshDashboard();
  renderEmployeeGrid();
  showToast(`Status updated to "${newStatus}".`, 'success');
}

// ──────────────────────────────────────────────
// RENDER TASKS TABLE
// ──────────────────────────────────────────────
function getFilteredTasks() {
  const empFilter   = document.getElementById('filterEmployee')?.value  || '';
  const statFilter  = document.getElementById('filterStatus')?.value    || '';
  const prioFilter  = document.getElementById('filterPriority')?.value  || '';
  const search      = (document.getElementById('searchTask')?.value || '').toLowerCase();

  return tasks.filter(t => {
    if (empFilter  && t.employeeId !== empFilter)                       return false;
    if (statFilter && t.status !== statFilter)                          return false;
    if (prioFilter && t.priority !== prioFilter)                        return false;
    if (search     && !t.name.toLowerCase().includes(search) &&
                      !t.desc?.toLowerCase().includes(search))          return false;
    return true;
  }).sort((a, b) => b.createdAt - a.createdAt);
}

function renderTasksTable() {
  const tbody = document.getElementById('tasksTableBody');
  const empty = document.getElementById('tasksEmpty');
  if (!tbody) return;

  const filtered = getFilteredTasks();
  tbody.innerHTML = '';

  if (filtered.length === 0) {
    empty.classList.add('show');
    return;
  }
  empty.classList.remove('show');

  filtered.forEach((task, i) => {
    const emp  = employees.find(e => e.id === task.employeeId);
    const over = isOverdue(task.due) && task.status !== 'Completed';
    const row  = document.createElement('tr');
    row.innerHTML = `
      <td>${i + 1}</td>
      <td class="task-name-cell">${escHtml(task.name)}</td>
      <td class="task-desc-cell" title="${escHtml(task.desc || '')}">${escHtml(task.desc || '—')}</td>
      <td>
        ${emp ? `<span class="employee-chip">
          <span class="chip-avatar">${initials(emp.name)}</span>
          ${escHtml(emp.name)}
        </span>` : `<span class="employee-chip">Unknown</span>`}
      </td>
      <td><span class="badge badge-${task.priority.toLowerCase()}">${task.priority}</span></td>
      <td>
        <span class="badge badge-${task.status.toLowerCase()}"
              onclick="cycleStatus('${task.id}')"
              title="Click to cycle status"
              style="cursor:pointer">${task.status}</span>
      </td>
      <td class="due-date-cell ${over ? 'overdue' : ''}">
        ${over ? '⚠ ' : ''}${formatDate(task.due)}
      </td>
      <td class="actions-cell">
        <button class="icon-btn" onclick="openModal('task','${task.id}')" title="Edit task">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
        </button>
        <button class="icon-btn danger" onclick="deleteTask('${task.id}')" title="Delete task">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
            <path d="M10 11v6M14 11v6"/>
          </svg>
        </button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

const STATUS_CYCLE = ['Pending', 'Working', 'Completed'];
function cycleStatus(taskId) {
  const idx  = tasks.findIndex(t => t.id === taskId);
  if (idx === -1) return;
  const cur  = tasks[idx].status;
  const next = STATUS_CYCLE[(STATUS_CYCLE.indexOf(cur) + 1) % STATUS_CYCLE.length];
  tasks[idx].status = next;
  saveAll();
  renderTasksTable();
  refreshDashboard();
  renderEmployeeGrid();
  showToast(`Task moved to "${next}".`, 'success');
}

function clearFilters() {
  document.getElementById('filterEmployee').value = '';
  document.getElementById('filterStatus').value   = '';
  document.getElementById('filterPriority').value = '';
  document.getElementById('searchTask').value     = '';
  renderTasksTable();
}

// ──────────────────────────────────────────────
// POPULATE SELECTS
// ──────────────────────────────────────────────
function populateEmployeeSelects() {
  const selects = [
    document.getElementById('taskEmployee'),
    document.getElementById('filterEmployee')
  ];
  selects.forEach(sel => {
    if (!sel) return;
    const current = sel.value;
    // Keep first option (placeholder or All)
    while (sel.options.length > 1) sel.remove(1);
    employees.forEach(emp => {
      const opt = new Option(emp.name, emp.id);
      sel.add(opt);
    });
    if (current) sel.value = current;
  });
}

// ──────────────────────────────────────────────
// DASHBOARD — STATS & RECENT TASKS
// ──────────────────────────────────────────────
function refreshDashboard() {
  const total     = tasks.length;
  const pending   = tasks.filter(t => t.status === 'Pending').length;
  const working   = tasks.filter(t => t.status === 'Working').length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pct       = total > 0 ? Math.round((completed / total) * 100) : 0;

  animateCounter('totalTasks',     total);
  animateCounter('pendingTasks',   pending);
  animateCounter('workingTasks',   working);
  animateCounter('completedTasks', completed);

  const badge = document.getElementById('completionBadge');
  if (badge) badge.textContent = `${pct}% done`;

  // Recent tasks table (last 5)
  const tbody = document.getElementById('recentTasksBody');
  const empty = document.getElementById('recentEmpty');
  if (!tbody) return;
  tbody.innerHTML = '';

  const recent = [...tasks].sort((a,b) => b.createdAt - a.createdAt).slice(0, 5);
  if (recent.length === 0) {
    empty.classList.add('show');
  } else {
    empty.classList.remove('show');
    recent.forEach((task, i) => {
      const row = document.createElement('tr');
      const over = isOverdue(task.due) && task.status !== 'Completed';
      row.innerHTML = `
        <td>${i+1}</td>
        <td class="task-name-cell">${escHtml(task.name)}</td>
        <td>
          <span class="employee-chip">
            <span class="chip-avatar">${initials(getEmployeeName(task.employeeId))}</span>
            ${escHtml(getEmployeeName(task.employeeId))}
          </span>
        </td>
        <td><span class="badge badge-${task.priority.toLowerCase()}">${task.priority}</span></td>
        <td><span class="badge badge-${task.status.toLowerCase()}">${task.status}</span></td>
        <td class="due-date-cell ${over ? 'overdue' : ''}">${formatDate(task.due)}</td>
      `;
      tbody.appendChild(row);
    });
  }

  renderDashboardCharts(pending, working, completed);
}

function animateCounter(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  const start    = parseInt(el.textContent) || 0;
  const duration = 500;
  const step     = (timestamp) => {
    if (!step.start) step.start = timestamp;
    const progress = Math.min((timestamp - step.start) / duration, 1);
    el.textContent = Math.round(start + (target - start) * easeOut(progress));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

// ──────────────────────────────────────────────
// CHART INSTANCES
// ──────────────────────────────────────────────
const chartInstances = {};

function destroyChart(key) {
  if (chartInstances[key]) {
    chartInstances[key].destroy();
    delete chartInstances[key];
  }
}

const CHART_COLORS = {
  pending:   '#f59e0b',
  working:   '#3b82f6',
  completed: '#10b981',
  high:      '#ef4444',
  medium:    '#f59e0b',
  low:       '#10b981',
  accent:    '#6366f1',
};

const PALETTE = [
  '#6366f1','#8b5cf6','#ec4899','#3b82f6','#10b981',
  '#f59e0b','#ef4444','#06b6d4','#84cc16','#f97316'
];

function chartDefaults() {
  Chart.defaults.color          = '#94a3b8';
  Chart.defaults.borderColor    = 'rgba(255,255,255,0.07)';
  Chart.defaults.font.family    = "'Inter', system-ui, sans-serif";
}

// ── Dashboard Charts ──
function renderDashboardCharts(pending, working, completed) {
  chartDefaults();

  // Donut chart
  destroyChart('dashDonut');
  const donutCtx = document.getElementById('dashDonutChart');
  if (donutCtx) {
    chartInstances['dashDonut'] = new Chart(donutCtx, {
      type: 'doughnut',
      data: {
        labels: ['Pending', 'In Progress', 'Completed'],
        datasets: [{
          data: [pending, working, completed],
          backgroundColor: [CHART_COLORS.pending, CHART_COLORS.working, CHART_COLORS.completed],
          borderColor: '#1e2340',
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        cutout: '68%',
        plugins: {
          legend: { position: 'bottom', labels: { padding: 14, usePointStyle: true, pointStyleWidth: 8 } },
          tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}` } }
        },
        animation: { animateScale: true, animateRotate: true }
      }
    });
  }

  // Bar chart — tasks per employee
  destroyChart('dashBar');
  const barCtx = document.getElementById('dashBarChart');
  if (barCtx) {
    const labels    = employees.map(e => e.name.split(' ')[0]);
    const totals    = employees.map(e => tasks.filter(t => t.employeeId === e.id).length);
    const doneArr   = employees.map(e => tasks.filter(t => t.employeeId === e.id && t.status === 'Completed').length);
    const workArr   = employees.map(e => tasks.filter(t => t.employeeId === e.id && t.status === 'Working').length);
    const pendArr   = employees.map(e => tasks.filter(t => t.employeeId === e.id && t.status === 'Pending').length);

    chartInstances['dashBar'] = new Chart(barCtx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Completed', data: doneArr,  backgroundColor: CHART_COLORS.completed, borderRadius: 6, borderSkipped: false },
          { label: 'Working',   data: workArr,  backgroundColor: CHART_COLORS.working,   borderRadius: 6, borderSkipped: false },
          { label: 'Pending',   data: pendArr,  backgroundColor: CHART_COLORS.pending,   borderRadius: 6, borderSkipped: false }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: { position: 'bottom', labels: { padding: 14, usePointStyle: true, pointStyleWidth: 8 } }
        },
        scales: {
          x: { stacked: true, grid: { display: false } },
          y: { stacked: true, beginAtZero: true, ticks: { stepSize: 1, precision: 0 } }
        }
      }
    });
  }
}

// ── Analytics Charts ──
function renderAnalyticsCharts() {
  chartDefaults();

  const pending   = tasks.filter(t => t.status === 'Pending').length;
  const working   = tasks.filter(t => t.status === 'Working').length;
  const completed = tasks.filter(t => t.status === 'Completed').length;
  const high      = tasks.filter(t => t.priority === 'High').length;
  const medium    = tasks.filter(t => t.priority === 'Medium').length;
  const low       = tasks.filter(t => t.priority === 'Low').length;

  // 1. Status doughnut
  destroyChart('analyticsDoughnut');
  const ctx1 = document.getElementById('analyticsDoughnut');
  if (ctx1) {
    chartInstances['analyticsDoughnut'] = new Chart(ctx1, {
      type: 'doughnut',
      data: {
        labels: ['Pending','In Progress','Completed'],
        datasets: [{
          data: [pending, working, completed],
          backgroundColor: [CHART_COLORS.pending, CHART_COLORS.working, CHART_COLORS.completed],
          borderColor: '#1e2340',
          borderWidth: 3,
          hoverOffset: 10
        }]
      },
      options: {
        cutout: '65%',
        plugins: {
          legend: { position: 'bottom', labels: { usePointStyle: true, padding: 14 } }
        }
      }
    });
  }

  // 2. Priority bar
  destroyChart('analyticsPriorityBar');
  const ctx2 = document.getElementById('analyticsPriorityBar');
  if (ctx2) {
    chartInstances['analyticsPriorityBar'] = new Chart(ctx2, {
      type: 'bar',
      data: {
        labels: ['High', 'Medium', 'Low'],
        datasets: [{
          label: 'Tasks',
          data: [high, medium, low],
          backgroundColor: [CHART_COLORS.high, CHART_COLORS.medium, CHART_COLORS.low],
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { beginAtZero: true, ticks: { stepSize: 1, precision: 0 } }
        }
      }
    });
  }

  // 3. Employee performance (horizontal bar)
  destroyChart('analyticsEmployeeBar');
  const ctx3 = document.getElementById('analyticsEmployeeBar');
  if (ctx3) {
    const empNames  = employees.map(e => e.name);
    const empTotal  = employees.map(e => tasks.filter(t => t.employeeId === e.id).length);
    const empDone   = employees.map(e => tasks.filter(t => t.employeeId === e.id && t.status === 'Completed').length);

    chartInstances['analyticsEmployeeBar'] = new Chart(ctx3, {
      type: 'bar',
      data: {
        labels: empNames,
        datasets: [
          { label: 'Total Tasks', data: empTotal, backgroundColor: 'rgba(99,102,241,0.6)', borderRadius: 6, borderSkipped: false },
          { label: 'Completed',   data: empDone,  backgroundColor: CHART_COLORS.completed, borderRadius: 6, borderSkipped: false }
        ]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { usePointStyle: true, padding: 14 } }
        },
        scales: {
          x: { beginAtZero: true, ticks: { stepSize: 1, precision: 0 } },
          y: { grid: { display: false } }
        }
      }
    });
  }

  // 4. Completion rate (polar area)
  destroyChart('analyticsCompletionRate');
  const ctx4 = document.getElementById('analyticsCompletionRate');
  if (ctx4) {
    const rates = employees.map(e => {
      const tot  = tasks.filter(t => t.employeeId === e.id).length;
      const done = tasks.filter(t => t.employeeId === e.id && t.status === 'Completed').length;
      return tot > 0 ? Math.round((done / tot) * 100) : 0;
    });
    chartInstances['analyticsCompletionRate'] = new Chart(ctx4, {
      type: 'polarArea',
      data: {
        labels: employees.map(e => e.name.split(' ')[0]),
        datasets: [{
          data: rates,
          backgroundColor: employees.map((_, i) => PALETTE[i % PALETTE.length] + 'bb'),
          borderColor: employees.map((_, i) => PALETTE[i % PALETTE.length]),
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom', labels: { usePointStyle: true, padding: 12 } },
          tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed.r}%` } }
        },
        scales: { r: { beginAtZero: true, max: 100, ticks: { stepSize: 25 } } }
      }
    });
  }
}

// ──────────────────────────────────────────────
// TOAST NOTIFICATIONS
// ──────────────────────────────────────────────
const TOAST_ICONS = { success: '✅', error: '❌', info: 'ℹ️' };

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${TOAST_ICONS[type] || 'ℹ️'}</span>${escHtml(message)}`;
  toast.onclick = () => toast.remove();
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ──────────────────────────────────────────────
// XSS ESCAPE
// ──────────────────────────────────────────────
function escHtml(str = '') {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#39;');
}

// ──────────────────────────────────────────────
// SEED DEMO DATA (first-time visit)
// ──────────────────────────────────────────────
function seedDemoData() {
  if (employees.length > 0) return;

  const demoEmps = [
    { id: 'e1', name: 'Alice Johnson',  role: 'Frontend Developer', dept: 'Engineering', email: 'alice@taskflow.io',   createdAt: Date.now() - 8e6 },
    { id: 'e2', name: 'Bob Martinez',   role: 'Backend Developer',  dept: 'Engineering', email: 'bob@taskflow.io',     createdAt: Date.now() - 7e6 },
    { id: 'e3', name: 'Cara Singh',     role: 'UI/UX Designer',     dept: 'Design',      email: 'cara@taskflow.io',    createdAt: Date.now() - 6e6 },
    { id: 'e4', name: 'David Chen',     role: 'QA Engineer',        dept: 'Engineering', email: 'david@taskflow.io',   createdAt: Date.now() - 5e6 },
    { id: 'e5', name: 'Emma Williams',  role: 'Product Manager',    dept: 'Operations',  email: 'emma@taskflow.io',    createdAt: Date.now() - 4e6 },
  ];

  const today = new Date().toISOString().split('T')[0];
  const futureDays = (n) => {
    const d = new Date(); d.setDate(d.getDate() + n);
    return d.toISOString().split('T')[0];
  };

  const demoTasks = [
    { id: 't1',  name: 'Design Homepage Mockup',      desc: 'Create wireframes and high-fidelity mockup for homepage',  employeeId: 'e3', priority: 'High',   status: 'Completed', due: today,        createdAt: Date.now() - 7e6 },
    { id: 't2',  name: 'Implement REST API',           desc: 'Build authentication and task endpoints',                  employeeId: 'e2', priority: 'High',   status: 'Working',   due: futureDays(3), createdAt: Date.now() - 6e6 },
    { id: 't3',  name: 'Setup CI/CD Pipeline',         desc: 'Configure GitHub Actions for automated testing',           employeeId: 'e2', priority: 'Medium', status: 'Pending',   due: futureDays(7), createdAt: Date.now() - 5e6 },
    { id: 't4',  name: 'Build Dashboard Components',   desc: 'Implement React components for the analytics dashboard',   employeeId: 'e1', priority: 'High',   status: 'Working',   due: futureDays(2), createdAt: Date.now() - 4e6 },
    { id: 't5',  name: 'Write Unit Tests',             desc: 'Achieve 80% code coverage on critical modules',            employeeId: 'e4', priority: 'Medium', status: 'Pending',   due: futureDays(5), createdAt: Date.now() - 4e6 },
    { id: 't6',  name: 'User Research Interviews',      desc: 'Conduct 10 user interviews for product feedback',          employeeId: 'e5', priority: 'High',   status: 'Completed', due: today,        createdAt: Date.now() - 3e6 },
    { id: 't7',  name: 'Database Schema Design',       desc: 'Design normalized schema for task and user data',          employeeId: 'e2', priority: 'High',   status: 'Completed', due: today,        createdAt: Date.now() - 3e6 },
    { id: 't8',  name: 'Mobile Responsive Layout',     desc: 'Ensure all pages work on screens >= 320px',               employeeId: 'e1', priority: 'Medium', status: 'Working',   due: futureDays(4), createdAt: Date.now() - 2e6 },
    { id: 't9',  name: 'Performance Audit',            desc: 'Run Lighthouse audit and optimize to score >90',           employeeId: 'e4', priority: 'Low',    status: 'Pending',   due: futureDays(10),createdAt: Date.now() - 2e6 },
    { id: 't10', name: 'Release Notes v1.0',           desc: 'Write changelog and release documentation',                employeeId: 'e5', priority: 'Low',    status: 'Pending',   due: futureDays(14),createdAt: Date.now() - 1e6 },
    { id: 't11', name: 'Icon Design System',           desc: 'Create consistent icon set for all UI components',         employeeId: 'e3', priority: 'Medium', status: 'Working',   due: futureDays(6), createdAt: Date.now() - 1e6 },
    { id: 't12', name: 'Security Penetration Test',    desc: 'Identify and patch vulnerabilities',                       employeeId: 'e4', priority: 'High',   status: 'Pending',   due: futureDays(8), createdAt: Date.now() - 5e5 },
  ];

  employees = demoEmps;
  tasks     = demoTasks;
  saveAll();
}

// ──────────────────────────────────────────────
// INIT
// ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  seedDemoData();
  populateEmployeeSelects();
  refreshDashboard();
  renderEmployeeGrid();
  renderTasksTable();
});
