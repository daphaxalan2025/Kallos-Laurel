"use strict";

const DEMO_USERS = Object.freeze({
  admin:     { password: "admin123",     role: "admin",        name: "Alexandra Reyes" },
  manager:   { password: "manager123",   role: "manager",      name: "Morgan Santos" },
  reception: { password: "reception123",role: "receptionist", name: "Jamie Cruz" },
  stylist:   { password: "stylist123",   role: "stylist",      name: "Taylor Garcia" },
  assistant: { password: "assistant123",role: "assistant",    name: "Casey Flores" }
});

const ROLE_DASHBOARDS = Object.freeze({
  admin: "admin-dashboard.html",
  manager: "manager-dashboard.html",
  receptionist: "receptionist-dashboard.html",
  stylist: "stylist-dashboard.html",
  assistant: "assistant-dashboard.html"
});

const SESSION_KEY = "kallosLaurelSession";

function login(username, password) {
  if (typeof username !== "string" || typeof password !== "string") {
    return { success: false, message: "Please enter a valid username and password." };
  }

  const cleanUsername = username.trim().toLowerCase();
  if (!cleanUsername || !password) {
    return { success: false, message: "Username and password are required." };
  }

  const account = DEMO_USERS[cleanUsername];
  if (!account || account.password !== password) {
    return { success: false, message: "Incorrect username or password. Please try again." };
  }

  const session = {
    username: cleanUsername,
    role: account.role,
    name: account.name,
    signedInAt: new Date().toISOString()
  };

  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    return { success: false, message: "Your browser could not create a session. Please enable session storage." };
  }

  return { success: true, session: session };
}

function getSession() {
  let saved;
  try {
    saved = sessionStorage.getItem(SESSION_KEY);
    if (!saved) return null;

    const session = JSON.parse(saved);
    const account = session && DEMO_USERS[session.username];

    if (!account ||
        session.role !== account.role ||
        session.name !== account.name ||
        !Object.prototype.hasOwnProperty.call(ROLE_DASHBOARDS, session.role)) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }

    return session;
  } catch (error) {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
    return null;
  }
}

function redirectToDashboard(role) {
  const page = ROLE_DASHBOARDS[role];
  if (!page) {
    logout();
    return;
  }
  window.location.href = "dashboard/" + page;
}

function requireRole(requiredRole) {
  const session = getSession();

  if (!session) {
    window.location.replace("../index.html");
    return false;
  }

  if (session.role !== requiredRole) {
    // A signed-in user cannot open another role's dashboard by typing its URL.
    window.location.replace(ROLE_DASHBOARDS[session.role]);
    return false;
  }

  return true;
}

function logout() {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } finally {
    window.location.replace("../index.html");
  }
}
