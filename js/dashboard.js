"use strict";

const DASHBOARD_DATA = {
  admin: {
    label: "Administrator",
    title: "Salon overview",
    greeting: "Your salon at a glance",
    description: "Monitor the overall performance and activity of Kallos Laurel.",
    nav: [["Overview","grid"],["Staff management","users"],["Service catalogue","scissors"],["Reports & analytics","chart"],["System settings","settings"]],
    stats: [["Total revenue","₱128,450","+12.8% this month"],["Appointments","186","+8.4% this month"],["Active staff","12","Across all roles"],["Client satisfaction","4.9/5","Based on recent feedback"]],
    tasks: [["Review monthly performance report","Today · 10:00 AM","Pending"],["Approve updated service list","Today · 1:30 PM","In review"],["Check staff schedule","Tomorrow · 9:00 AM","Upcoming"]],
    activity: [["New appointment booked","Maria D. · Hair treatment","09:42 AM"],["Staff profile updated","Stylist · Taylor Garcia","09:15 AM"],["Service marked completed","Hair color · Reception","08:50 AM"]]
  },
  manager: {
    label: "Salon Manager",
    title: "Operations overview",
    greeting: "Keep the salon running beautifully",
    description: "Coordinate daily operations, team schedules, and service quality.",
    nav: [["Overview","grid"],["Staff schedules","calendar"],["Appointments","clock"],["Inventory","box"],["Performance reports","chart"]],
    stats: [["Today's appointments","24","+3 from yesterday"],["Staff on duty","8","2 shifts scheduled"],["Services completed","17","71% of daily target"],["Pending requests","5","Needs your review"]],
    tasks: [["Confirm afternoon staff rotation","Today · 11:00 AM","Pending"],["Review product stock levels","Today · 2:00 PM","In review"],["Prepare weekly team check-in","Friday · 9:00 AM","Upcoming"]],
    activity: [["Shift schedule updated","Front desk · Jamie Cruz","10:05 AM"],["Inventory request submitted","Hair care products","09:36 AM"],["Appointment rescheduled","Client · Olivia M.","09:12 AM"]]
  },
  receptionist: {
    label: "Receptionist",
    title: "Front desk overview",
    greeting: "A warm welcome starts here",
    description: "Manage client bookings and keep the front desk organized.",
    nav: [["Overview","grid"],["Appointments","calendar"],["Clients","users"],["Bookings","clock"],["Payments","wallet"]],
    stats: [["Today's bookings","24","6 still to arrive"],["Checked in","9","On today's schedule"],["Waiting clients","3","Average wait: 8 min"],["Completed bookings","12","So far today"]],
    tasks: [["Confirm 2 pending appointments","Before 12:00 PM","Pending"],["Call back a client inquiry","Today · 1:00 PM","In review"],["Prepare tomorrow's booking list","Today · 5:00 PM","Upcoming"]],
    activity: [["Appointment confirmed","Olivia M. · Haircut","10:18 AM"],["Client checked in","Sophia R. · Manicure","10:02 AM"],["New client registered","Isabella T.","09:44 AM"]]
  },
  stylist: {
    label: "Hair Stylist",
    title: "My workday",
    greeting: "Create something beautiful today",
    description: "View your appointments, assigned clients, and service progress.",
    nav: [["Overview","grid"],["My appointments","calendar"],["My clients","users"],["Service history","history"],["My schedule","clock"]],
    stats: [["My appointments","6","2 upcoming"],["Clients served","4","Today"],["Services completed","4","67% of today's list"],["Client rating","4.9/5","Recent feedback"]],
    tasks: [["Prepare consultation for Olivia","10:45 AM · Hair color","Pending"],["Complete client service notes","After next appointment","In review"],["Sanitize styling station","Between appointments","Upcoming"]],
    activity: [["Service completed","Sophia R. · Haircut","10:10 AM"],["Client consultation added","Olivia M. · Hair color","09:48 AM"],["Appointment accepted","Isabella T. · Styling","09:20 AM"]]
  },
  assistant: {
    label: "Salon Assistant",
    title: "My task board",
    greeting: "Little details make a big difference",
    description: "Stay on top of your assigned support tasks and salon preparations.",
    nav: [["Overview","grid"],["Assigned tasks","check"],["Room preparation","home"],["Supplies","box"],["My schedule","calendar"]],
    stats: [["Assigned tasks","8","3 completed"],["Stations prepared","4","Ready for clients"],["Supply requests","2","For review"],["Tasks completed","3","38% of today's list"]],
    tasks: [["Prepare styling station 3","Before 11:00 AM","Pending"],["Restock towels and capes","Today · 11:30 AM","In review"],["Clean and sanitize wash area","After client service","Upcoming"]],
    activity: [["Station 2 prepared","Styling area","10:12 AM"],["Towel supplies restocked","Back room","09:55 AM"],["Task marked completed","Reception support","09:30 AM"]]
  }
};

function initializeDashboard(role) {
  if (!requireRole(role)) return;

  const session = getSession();
  const data = DASHBOARD_DATA[role];
  if (!data) {
    logout();
    return;
  }

  document.title = data.label + " | Kallos Laurel";
  document.getElementById("user-name").textContent = session.name;
  document.getElementById("user-role").textContent = data.label;
  document.getElementById("welcome-name").textContent = session.name.split(" ")[0];
  document.getElementById("page-title").textContent = data.title;
  document.getElementById("page-description").textContent = data.description;
  document.getElementById("role-label").textContent = data.label;

  const nav = document.getElementById("side-nav");
  data.nav.forEach((item, index) => {
    const link = document.createElement("a");
    link.href = "#";
    link.className = "nav-link" + (index === 0 ? " active" : "");
    link.innerHTML = '<span class="nav-icon">' + iconFor(item[1]) + '</span><span>' + item[0] + '</span>';
    link.addEventListener("click", event => {
      event.preventDefault();
      nav.querySelectorAll(".nav-link").forEach(el => el.classList.remove("active"));
      link.classList.add("active");
      if (index !== 0) {
        document.getElementById("page-description").textContent =
          item[0] + " is part of the " + data.label.toLowerCase() + " workspace demo.";
      } else {
        document.getElementById("page-description").textContent = data.description;
      }
    });
    nav.appendChild(link);
  });

  const stats = document.getElementById("stats-grid");
  data.stats.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.innerHTML = '<div class="stat-top"><span class="stat-symbol">' +
      ["₱","✦","♙","★"][index] + '</span><span class="stat-trend">' +
      item[2] + '</span></div><p class="stat-label">' + item[0] +
      '</p><p class="stat-value">' + item[1] + '</p>';
    stats.appendChild(card);
  });

  const tasks = document.getElementById("task-list");
  data.tasks.forEach(item => {
    const row = document.createElement("div");
    row.className = "task-row";
    row.innerHTML = '<span class="task-check">✓</span><div class="task-copy"><b>' +
      item[0] + '</b><small>' + item[1] + '</small></div><span class="status">' +
      item[2] + '</span>';
    tasks.appendChild(row);
  });

  const activity = document.getElementById("activity-list");
  data.activity.forEach(item => {
    const row = document.createElement("div");
    row.className = "activity-row";
    row.innerHTML = '<span class="activity-dot"></span><div class="activity-copy"><b>' +
      item[0] + '</b><small>' + item[1] + '</small></div><time>' + item[2] + '</time>';
    activity.appendChild(row);
  });

  document.getElementById("logout-button").addEventListener("click", logout);
  document.getElementById("mobile-menu").addEventListener("click", () => {
    document.querySelector(".sidebar").classList.toggle("sidebar-open");
  });
  document.getElementById("today-date").textContent = new Intl.DateTimeFormat("en-PH", {
    weekday: "long", month: "long", day: "numeric", year: "numeric"
  }).format(new Date());
}

function iconFor(name) {
  const icons = {
    grid: "▦", users: "♙", scissors: "✂", chart: "▥", settings: "⚙",
    calendar: "▣", clock: "◷", box: "▤", wallet: "₱", history: "↺",
    check: "✓", home: "⌂"
  };
  return icons[name] || "•";
}
