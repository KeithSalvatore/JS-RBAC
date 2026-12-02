// Demo users for the classroom RBAC activity.
// In a real application, credentials and roles must be checked on a secure server.
const USERS = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "staff", password: "staff123", role: "staff" },
  { username: "user",  password: "user123",  role: "user" }
];

const DASHBOARDS = {
  admin: "dashboard/admin-dashboard.html",
  staff: "dashboard/staff-dashboard.html",
  user: "dashboard/user-dashboard.html"
};

function login(username, password) {
  const account = USERS.find(function (user) {
    return user.username === username && user.password === password;
  });

  if (!account) return null;

  const session = {
    username: account.username,
    role: account.role
  };

  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) return null;

  try {
    const session = JSON.parse(savedSession);
    if (
      session &&
      typeof session.username === "string" &&
      Object.prototype.hasOwnProperty.call(DASHBOARDS, session.role)
    ) {
      return session;
    }
  } catch (error) {
    // Invalid session data is treated as a signed-out state.
  }

  sessionStorage.removeItem("session");
  return null;
}

function openDashboard(role) {
  if (Object.prototype.hasOwnProperty.call(DASHBOARDS, role)) {
    window.location.href = DASHBOARDS[role];
  } else {
    logout();
  }
}

function requireRole(requiredRole) {
  const session = getSession();

  if (!session) {
    window.location.href = "../index.html";
    return null;
  }

  if (session.role !== requiredRole) {
    openDashboard(session.role);
    return null;
  }

  return session;
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.href = "../index.html";
}

