// app.js (cleaned & consolidated)
const $ = id => document.getElementById(id);
const $$ = sel => [...document.querySelectorAll(sel)];

const demoData = {
  stakeholders: [
    { id: 1, name: 'Johannesburg North Primary', org: 'JNP', category: 'School', email: 'principal@jnp.co.za', phone: '011-123-4567', last: '2024-12-15', next: '2025-10-21' },
    { id: 2, name: 'Pretoria High School', org: 'PHS', category: 'School', email: 'admin@phs.co.za', phone: '012-987-6543', last: '2024-12-18', next: '2025-10-22' },
    { id: 3, name: 'Tshwane Education Dept', org: 'Tshwane Gov', category: 'Government', email: 'info@tshwane.gov.za', phone: '012-345-6789', last: '2024-12-20', next: '2025-10-30' }
  ],
  engagements: [
    { who: 'Johannesburg Primary School', type: 'Meeting', date: '2025-10-18', note: 'Discussed tender requirements.' },
    { who: 'Office Supplies Co', type: 'Call', date: '2025-10-17', note: 'Confirmed delivery schedule.' },
    { who: 'Gauteng Education Dept', type: 'Email', date: '2025-10-16', note: 'Submitted tender documents.' }
  ],
  notifications: [
    { id: 1, title: 'Follow-up due today', text: 'Johannesburg Primary School - Tender pricing update', date: '2025-10-21', level: 'high' },
    { id: 2, title: 'Upcoming meeting', text: 'Pretoria High School - Site visit tomorrow', date: '2025-10-22', level: 'medium' },
    { id: 3, title: 'Tender deadline', text: 'Gauteng Education Dept - 9 days remaining', date: '2025-10-30', level: 'high' }
  ]
};

/*  Dashboard  */
/*  Dashboard – Role Based  */
function renderDashboard(role = "User") {
  let roleHeader = "";
  let kpis = "";
  let quickActions = "";

  switch (role) {
    case "Admin":
      roleHeader = "Executive Overview";
      kpis = `
        <div class="card glass kpi"><h3>Total Stakeholders</h3><p>${demoData.stakeholders.length}</p></div>
        <div class="card glass kpi"><h3>Active Engagements</h3><p>${demoData.engagements.length}</p></div>
        <div class="card glass kpi"><h3>Notifications</h3><p>${demoData.notifications.length}</p></div>`;
      quickActions = `
        <button class="btn-action" id="btnReports">📊 View Reports</button>
        <button class="btn-action" id="btnManageUsers">👥 Manage Users</button>`;
      break;

    case "ProjectManager":
      roleHeader = "Project Management Dashboard";
      kpis = `
        <div class="card glass kpi"><h3>My Stakeholders</h3><p>${demoData.stakeholders.length}</p></div>
        <div class="card glass kpi"><h3>Engagements Logged</h3><p>${demoData.engagements.length}</p></div>`;
      quickActions = `
        <button class="btn-action" id="btnAddStakeholder">➕ Add Stakeholder</button>
        <button class="btn-action" id="btnLogEngagement">📝 Log Engagement</button>`;
      break;

    case "Client":
      roleHeader = "Client Portal";
      kpis = `
        <div class="card glass kpi"><h3>Active Projects</h3><p>3</p></div>
        <div class="card glass kpi"><h3>Documents Uploaded</h3><p>12</p></div>`;
      quickActions = `
        <button class="btn-action" id="btnUploadDoc">📁 Upload Document</button>
        <button class="btn-action" id="btnViewUpdates">🔍 View Updates</button>`;
      break;

    case "Supplier":
      roleHeader = "Supplier Portal";
      kpis = `
        <div class="card glass kpi"><h3>Deliveries Pending</h3><p>2</p></div>
        <div class="card glass kpi"><h3>Invoices Submitted</h3><p>5</p></div>`;
      quickActions = `
        <button class="btn-action" id="btnUploadInvoice">💸 Upload Invoice</button>
        <button class="btn-action" id="btnCheckStatus">📦 Check Status</button>`;
      break;

    default:
      roleHeader = "User Dashboard";
  }

  $("dashboard").innerHTML = `
    <div class="dashboard-container">
      <h2>${roleHeader}</h2>
      <div class="kpi-grid">${kpis}</div>
      <div class="card glass quick-actions">
        <h3>Quick Actions</h3>
        ${quickActions}
      </div>
    </div>
  `;
}


/*  Stakeholders (with tabs) */
function renderStakeholders() {
  $("stakeholders").innerHTML = `
    <div class="stakeholder-page">
      <div class="card glass search-bar">
        <input id="searchInput" type="search" placeholder="Search stakeholders by name, company, or type...">
        <select id="filterType">
          <option value="all">All Types</option>
          <option value="School">School</option>
          <option value="Government">Government</option>
          <option value="Supplier">Supplier</option>
          <option value="Partner">Partner</option>
        </select>
      </div>

      <div id="stakeholderCards" class="stakeholder-cards">
        ${demoData.stakeholders.map(s => `
          <div class="card glass profile-card" data-type="${s.category}">
            <h3>${s.name}</h3>
            <p class="org">${s.org}</p>
            <p><strong>Type:</strong> ${s.category}</p>
            <p><strong>Email:</strong> ${s.email || '—'}</p>
            <button class="btn-view" data-id="${s.id}">View Profile</button>
          </div>
        `).join('')}
      </div>

      <div id="stakeholderProfile" class="profile-detail glass" hidden>
        <button class="btn-close">✖</button>
        <div class="profile-header">
          <h2 id="profName"></h2>
          <p id="profOrg"></p>
          <p id="profType"></p>
        </div>

        <div class="tabs">
          <button class="tab active" data-tab="overview">Overview</button>
          <button class="tab" data-tab="activity">Activity</button>
          <button class="tab" data-tab="analytics">Analytics</button>
          <button class="tab" data-tab="documents">Documents</button>
          <button class="tab" data-tab="permissions">Permissions</button>
        </div>

        <div class="tab-content">
          <div id="tab-overview" class="tab-panel visible">
            <h3>Contact Information</h3>
            <p><strong>Email:</strong> <span id="profEmail"></span></p>
            <p><strong>Phone:</strong> <span id="profPhone"></span></p>
            <p><strong>Next Follow-up:</strong> <span id="profNext"></span></p>
            <h3>Notes</h3>
            <textarea id="profNotes" placeholder="Add notes about this stakeholder..."></textarea>
            <div class="tags"><span class="tag">Priority</span><span class="tag">Active</span></div>
          </div>

          <div id="tab-activity" class="tab-panel">
            <h3>Recent Activity</h3>
            <ul class="timeline" id="profTimeline"></ul>
          </div>

          <div id="tab-analytics" class="tab-panel">
            <h3>Engagement Metrics</h3>
            <p><strong>Meetings Held:</strong> 5</p>
            <p><strong>Emails Exchanged:</strong> 12</p>
            <p><strong>Relationship Health:</strong> <span class="score good">Strong</span></p>
            <canvas id="engagementChart" width="300" height="150"></canvas>
          </div>

          <div id="tab-documents" class="tab-panel">
            <h3>Documents</h3>
            <ul class="docs"><li>📄 Tender_Proposal.pdf</li><li>📄 Contract_Agreement.docx</li></ul>
            <button class="btn-upload">📁 Upload New</button>
          </div>

          <div id="tab-permissions" class="tab-panel">
            <h3>Access & Permissions</h3>
            <p><strong>Assigned Role:</strong> Account Manager</p>
            <p><strong>Access Level:</strong> Read / Write</p>
            <p><strong>Audit Logs:</strong></p>
            <ul class="audit"><li>10/15/2025 — Profile updated</li><li>10/18/2025 — Document uploaded</li></ul>
          </div>
        </div>
      </div>
    </div>
  `;

  // Search & filter
  const searchInput = $("searchInput");
  const filterType = $("filterType");
  const cards = $$(".profile-card");

  function filterCards() {
    const q = (searchInput.value || "").toLowerCase();
    const t = filterType.value;
    cards.forEach(c => {
      const text = (c.textContent || "").toLowerCase();
      const match = t === "all" || c.dataset.type === t;
      c.style.display = (text.includes(q) && match) ? "block" : "none";
    });
  }
  searchInput.addEventListener("input", filterCards);
  filterType.addEventListener("change", filterCards);

  // View profile
  const modal = $("stakeholderProfile");
  const close = modal.querySelector(".btn-close");
  close.onclick = () => modal.hidden = true;

  $$(".btn-view").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = demoData.stakeholders.find(x => x.id == btn.dataset.id);
      if (!s) return;
      $("profName").textContent = s.name;
      $("profOrg").textContent = s.org;
      $("profType").textContent = "Type: " + s.category;
      $("profEmail").textContent = s.email || '—';
      $("profPhone").textContent = s.phone || '—';
      $("profNext").textContent = s.next || '—';
      // Fill timeline for that stakeholder (demo: filter engagements)
      const timeline = $("profTimeline");
      timeline.innerHTML = demoData.engagements
        .filter(en => en.who.toLowerCase().includes((s.org + " " + s.name).toLowerCase()) || en.who.toLowerCase().includes(s.name.toLowerCase()))
        .map(en => `<li><span>•</span> ${en.date} — ${en.type}: ${en.note}</li>`).join('');
      modal.hidden = false;

      // draw small engagement chart in modal (demo)
      const chart = document.getElementById("engagementChart");
      if (chart) {
        const g = chart.getContext("2d");
        g.clearRect(0,0,chart.width,chart.height);
        g.fillStyle = "#3b82f6";
        g.fillRect(20, 120, 40, -70);
        g.fillRect(80, 120, 40, -50);
        g.fillRect(140, 120, 40, -90);
        g.fillStyle = "#c084fc";
        g.font = "12px Inter";
        g.fillText("Meetings", 10, 140);
      }
    });
  });

  // Tabs handling
  const tabs = $$(".tab");
  const panels = $$(".tab-panel");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      panels.forEach(p => p.classList.remove("visible"));
      tab.classList.add("active");
      const panel = $("tab-" + tab.dataset.tab);
      if (panel) panel.classList.add("visible");
    });
  });
}

/*  Engagements (with calendar)  */
function renderEngagements() {
  $("engagements").innerHTML = `
    <div class="engagement-page">
      <div class="card glass filter-bar">
        <input id="searchEng" type="search" placeholder="Search by stakeholder or notes...">
        <select id="engFilterType">
          <option value="all">All Types</option>
          <option value="Meeting">Meeting</option>
          <option value="Call">Call</option>
          <option value="Email">Email</option>
          <option value="Message">Message</option>
        </select>
        <input id="filterDate" type="date">
        <button id="btnAddEngagement" class="btn-action">➕ Add Engagement</button>
      </div>

      <div class="card glass engagement-list">
        <h2>Engagement Records</h2>
        <table class="data-table">
          <thead><tr><th>Stakeholder</th><th>Type</th><th>Date</th><th>Notes</th></tr></thead>
          <tbody id="engagementTable">
            ${demoData.engagements.map(e => `
              <tr>
                <td>${e.who}</td>
                <td>${e.type}</td>
                <td>${e.date}</td>
                <td>${e.note}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>

      <div class="card glass timeline-card">
        <h2>Engagement Timeline</h2>
        <ul class="timeline">
          ${demoData.engagements.map(e => `<li><span>🕓</span> ${e.date} — ${e.type} with ${e.who}</li>`).join('')}
        </ul>
      </div>

      <div class="card glass calendar-card">
        <h2>Engagement Calendar</h2>
        <div id="calendarGrid" class="calendar-grid"></div>
      </div>

      <div class="card glass chart-card">
        <h2>Engagement Analytics</h2>
        <canvas id="engChart" width="400" height="150"></canvas>
      </div>
    </div>
  `;

  // Render calendar grid
  renderCalendar();

  // Filtering logic
  const search = $("searchEng");
  const typeFilter = $("engFilterType");
  const dateFilter = $("filterDate");
  function filterEngagements() {
    const q = (search.value || "").toLowerCase();
    const type = typeFilter.value;
    const date = dateFilter.value;
    const rows = [...$("engagementTable").querySelectorAll("tr")];
    rows.forEach(r => {
      const text = (r.textContent || "").toLowerCase();
      const matchesQuery = text.includes(q);
      const matchesType = type === "all" || r.children[1].textContent === type;
      const matchesDate = !date || r.children[2].textContent === date;
      r.style.display = (matchesQuery && matchesType && matchesDate) ? "" : "none";
    });
  }
  search.addEventListener("input", filterEngagements);
  typeFilter.addEventListener("change", filterEngagements);
  dateFilter.addEventListener("change", filterEngagements);

  // Add engagement handler (uses global modal)
  $("btnAddEngagement").onclick = () => openGlobalModal("Add Engagement", `
    <label>Stakeholder</label><input id="engWho" placeholder="Stakeholder name">
    <label>Type</label>
    <select id="engType"><option>Meeting</option><option>Call</option><option>Email</option><option>Message</option></select>
    <label>Date</label><input id="engDate" type="date">
    <label>Notes</label><textarea id="engNote" placeholder="Summary or outcomes..."></textarea>
    <button id="saveEng" class="btn-add">Save</button>
  `, () => {
    const who = $("engWho").value.trim();
    const type = $("engType").value;
    const date = $("engDate").value;
    const note = $("engNote").value;
    if (!who || !date) return alert("Please fill all required fields.");
    demoData.engagements.push({ who, type, date, note });
    alert("✅ Engagement added (demo)");
    closeGlobalModal();
    renderEngagements();
    renderDashboard();
  });

  // Analytics chart
  const ctx = document.getElementById("engChart").getContext("2d");
  ctx.clearRect(0,0,400,150);
  ctx.fillStyle = "#3b82f6";
  ctx.fillRect(40, 130, 40, -60);
  ctx.fillRect(100, 130, 40, -80);
  ctx.fillRect(160, 130, 40, -100);
  ctx.fillRect(220, 130, 40, -90);
  ctx.fillStyle = "#c084fc";
  ctx.font = "12px Inter";
  ctx.fillText("Meetings", 30, 145);
  ctx.fillText("Calls", 100, 145);
  ctx.fillText("Emails", 160, 145);
  ctx.fillText("Messages", 220, 145);
}

/*  Reusable Modal (Fixed Close Button)  */
function openGlobalModal(title, html, onSave) {
  let overlay = document.getElementById("globalModal");
  if (!overlay) {
    document.body.insertAdjacentHTML("beforeend", `
      <div id="globalModal" class="modal-overlay">
        <div id="globalModalBox" class="modal-box glass"></div>
      </div>
    `);
    overlay = document.getElementById("globalModal");
  }

  const modalBox = $("globalModalBox");
  modalBox.innerHTML = `
    <h2>${title}</h2>
    <div class="modal-content">${html}</div>
    <div class="modal-footer">
      <button id="btnCloseModal" class="btn-close">Close</button>
    </div>
  `;

  // Show modal
  overlay.style.display = "flex";
  overlay.hidden = false;

  // Attach handlers
  $("btnCloseModal").onclick = () => closeGlobalModal();

  const saveBtn = modalBox.querySelector(".btn-add");
  if (saveBtn) saveBtn.onclick = onSave;

  // Allow clicking outside the box to close
  overlay.onclick = (e) => {
    if (e.target.id === "globalModal") closeGlobalModal();
  };
}

function closeGlobalModal() {
  const overlay = document.getElementById("globalModal");
  if (overlay) {
    overlay.style.display = "none";
    overlay.hidden = true;
  }
}


/*  Calendar Renderer  */
function renderCalendar() {
  const calendar = $("calendarGrid");
  if (!calendar) return;
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth(); // 0-index
  const days = new Date(year, month + 1, 0).getDate();
  const today = now.getDate();

  let html = "";
  for (let d = 1; d <= days; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const event = demoData.engagements.find(e => e.date === dateStr);
    html += `<div class="day ${d === today ? 'today' : ''} ${event ? 'event-day' : ''}">
      <span>${d}</span>
      ${event ? `<div class="event">${event.type}</div>` : ""}
    </div>`;
  }
  calendar.innerHTML = html;
}

/* Notifications Page  */
function renderNotifications() {
  // Render notifications container
  const notifContainer = `
    <div class="notifications-page">

      <!-- Header -->
      <div class="notif-header">
        <h2>Notifications Center</h2>
        <div class="notif-actions">
          <button id="markAllRead" class="btn-action">✅ Mark All as Read</button>
          <button id="deleteAll" class="btn-action danger">🗑️ Clear All</button>
        </div>
      </div>

      <!-- Filters -->
      <div class="card glass notif-filters">
        <select id="notifCategory">
          <option value="all">All Categories</option>
          <option value="system">System Updates</option>
          <option value="followup">Follow-ups</option>
          <option value="mention">Mentions</option>
        </select>
        <label class="toggle">
          <input type="checkbox" id="emailToggle">
          <span>Email Notifications</span>
        </label>
      </div>

      <!-- Notifications List -->
      <div id="notifList" class="notif-list">
        ${demoData.notifications.map(n => `
          <div class="notif-item glass ${n.level}" 
               data-id="${n.id}" 
               data-read="false" 
               data-category="${randomCategory()}">
            <div class="notif-icon">${getNotifIcon(n.level)}</div>
            <div class="notif-content">
              <strong>${n.title}</strong>
              <p>${n.text}</p>
              <small>${n.date}</small>
            </div>
            <div class="notif-actions-inline">
              <button class="btn-mini mark-read">Mark Read</button>
              <button class="btn-mini open-link">Open</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Inject into DOM
  $("notifications").innerHTML = notifContainer;

  // After rendering — attach all event handlers
  setTimeout(initNotificationButtons, 50);
}

/* -------------------- Reports Page (Interactive & Visual) -------------------- */
function renderReports() {
  $("reports").innerHTML = `
    <div class="reports-page">
      <div class="reports-header">
        <h2>📊 CRM Insights & Reports</h2>
        <div class="report-actions">
          <button id="exportPDF" class="btn-action">📄 Export PDF</button>
          <button id="exportCSV" class="btn-action">📊 Export CSV</button>
          <button id="scheduleReport" class="btn-action">⏰ Schedule Report</button>
        </div>
      </div>

      <!-- High-Level KPIs -->
      <div class="kpi-grid">
        <div class="card glass kpi"><h3>Total Stakeholders</h3><p class="value">${demoData.stakeholders.length}</p></div>
        <div class="card glass kpi"><h3>Active Engagements</h3><p class="value">${demoData.engagements.length}</p></div>
        <div class="card glass kpi"><h3>Engagement Growth</h3><p class="value">+15%</p></div>
        <div class="card glass kpi"><h3>Conversion Rate</h3><p class="value">72%</p></div>
      </div>

      <!-- Filters -->
      <div class="card glass filter-bar">
        <label>Date Range:</label>
        <input id="startDate" type="date">
        <input id="endDate" type="date">
        <label>Stakeholder Type:</label>
        <select id="reportType">
          <option value="all">All</option>
          <option value="School">School</option>
          <option value="Government">Government</option>
          <option value="Supplier">Supplier</option>
        </select>
        <button id="applyFilters" class="btn-action">🔍 Apply Filters</button>
      </div>

      <!-- Visual Charts -->
      <div class="card glass chart-card">
        <h3>Engagement Trends (Last 4 Weeks)</h3>
        <canvas id="reportChart" width="400" height="150"></canvas>
      </div>

      <div class="card glass chart-card">
        <h3>Stakeholder Growth</h3>
        <canvas id="growthChart" width="400" height="150"></canvas>
      </div>

      <!-- Automated Insights -->
      <div class="card glass insights-card">
        <h3>Automated Insights</h3>
        <ul>
          <li>📈 Engagements increased by <strong>15%</strong> this month.</li>
          <li>💼 2 new stakeholders added in the last 30 days.</li>
          <li>🕓 1 stakeholder is overdue for follow-up.</li>
          <li>💡 Predictive Insight: <strong>Pretoria High School</strong> may be a high-value lead.</li>
        </ul>
      </div>
    </div>
  `;

  // Draw demo charts
  drawReportsCharts();

  // Event handlers
  $("exportPDF").addEventListener("click", () => alert("📄 Export to PDF (demo only)"));
  $("exportCSV").addEventListener("click", () => alert("📊 Export to CSV (demo only)"));
  $("scheduleReport").addEventListener("click", () => alert("⏰ Report scheduled (demo only)"));
  $("applyFilters").addEventListener("click", () => alert("✅ Filters applied (demo only)"));
}

/* -------------------- Chart Drawing -------------------- */
function drawReportsCharts() {
  // Engagement Trends
  const ctx = document.getElementById("reportChart").getContext("2d");
  ctx.fillStyle = "#60a5fa";
  ctx.fillRect(40, 130, 40, -80);
  ctx.fillRect(100, 130, 40, -100);
  ctx.fillRect(160, 130, 40, -90);
  ctx.fillRect(220, 130, 40, -110);
  ctx.fillStyle = "#c084fc";
  ctx.font = "12px Inter";
  ctx.fillText("Week 1", 40, 145);
  ctx.fillText("Week 2", 100, 145);
  ctx.fillText("Week 3", 160, 145);
  ctx.fillText("Week 4", 220, 145);

  // Stakeholder Growth
  const ctx2 = document.getElementById("growthChart").getContext("2d");
  ctx2.fillStyle = "#34d399";
  ctx2.fillRect(40, 130, 40, -50);
  ctx2.fillRect(100, 130, 40, -70);
  ctx2.fillRect(160, 130, 40, -90);
  ctx2.fillRect(220, 130, 40, -120);
  ctx2.fillStyle = "#c084fc";
  ctx2.font = "12px Inter";
  ctx2.fillText("Q1", 40, 145);
  ctx2.fillText("Q2", 100, 145);
  ctx2.fillText("Q3", 160, 145);
  ctx2.fillText("Q4", 220, 145);
}




/*  Helper Functions for Notifications  */
function getNotifIcon(level) {
  switch (level) {
    case "high": return "⚠️";
    case "medium": return "📅";
    default: return "ℹ️";
  }
}
function randomCategory() {
  const cats = ["system", "followup", "mention"];
  return cats[Math.floor(Math.random() * cats.length)];
}




function initNotificationButtons() {
  const notifItems = $$(".notif-item");
  const markAllBtn = $("markAllRead");
  const deleteAllBtn = $("deleteAll");
  const categorySelect = $("notifCategory");
  const emailToggle = $("emailToggle");

  // --- Individual "Mark Read"
  notifItems.forEach(item => {
    const markReadBtn = item.querySelector(".mark-read");
    const openBtn = item.querySelector(".open-link");

    markReadBtn?.addEventListener("click", () => {
      item.dataset.read = "true";
      item.classList.add("read");
      alert(`✅ "${item.querySelector("strong").textContent}" marked as read.`);
    });

    openBtn?.addEventListener("click", () => {
      alert(`🔗 Opening related record (demo only).`);
    });
  });

  // --- "Mark All as Read"
  markAllBtn?.addEventListener("click", () => {
    notifItems.forEach(i => {
      i.dataset.read = "true";
      i.classList.add("read");
    });
    alert("✅ All notifications marked as read.");
  });

  // --- "Clear All"
  deleteAllBtn?.addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all notifications?")) {
      demoData.notifications = [];
      renderNotifications();
    }
  });

  // --- Filter by Category
  categorySelect?.addEventListener("change", e => {
    const category = e.target.value;
    notifItems.forEach(item => {
      const matches = category === "all" || item.dataset.category === category;
      item.style.display = matches ? "flex" : "none";
    });
  });

  // --- Email Notifications Toggle
  emailToggle?.addEventListener("change", e => {
    if (e.target.checked) {
      alert("📧 Email notifications enabled (demo).");
    } else {
      alert("🔕 Email notifications disabled (demo).");
    }
  });
}

/* === Helper Functions === */
function getNotifIcon(level) {
  switch (level) {
    case "high": return "⚠️";
    case "medium": return "📅";
    case "low": return "ℹ️";
    default: return "🔔";
  }
}

function randomCategory() {
  const cats = ["system", "followup", "mention"];
  return cats[Math.floor(Math.random() * cats.length)];
}



/*  Navigation & Init */
function switchPage(pageId) {
  $$(".page").forEach(p => p.hidden = true);
  $(pageId).hidden = false;
  $("pageTitle").textContent = pageId.charAt(0).toUpperCase() + pageId.slice(1);
  if (pageId === "dashboard") renderDashboard();
  if (pageId === "stakeholders") renderStakeholders();
  if (pageId === "engagements") renderEngagements();
  if (pageId === "notifications") renderNotifications();
  if (pageId === "reports") renderReports();

}

function initNav() {
  $$(".menu-item").forEach(btn => btn.addEventListener("click", () => {
    $$(".menu-item").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    switchPage(btn.dataset.page);
  }));
}

function initApp() {
  const user = localStorage.getItem("loggedInUser");
  const role = localStorage.getItem("userRole");

  // If no login data, go back to login page
  if (!user || !role) {
    window.location.href = "login.html";
    return;
  }

  // Display the user info in navbar
  if ($("userDisplay")) $("userDisplay").textContent = user;
  if ($("roleDisplay")) $("roleDisplay").textContent = role;
  if ($("userName")) $("userName").textContent = user.split("@")[0];

  // Render the dashboard based on the stored role
  renderDashboard(role);

  // Initialize menu/nav handlers
  initNav();

  // Logout button handler
  if ($("logoutBtn")) {
    $("logoutBtn").onclick = () => {
      if (confirm("Are you sure you want to log out?")) {
        localStorage.removeItem("loggedInUser");
        localStorage.removeItem("userRole");
        window.location.href = "login.html";
      }
    };
  }
}

document.addEventListener("DOMContentLoaded", initApp);
