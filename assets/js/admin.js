// ===============================
// Section Loader Configuration
// ===============================
const sections = {
  dashboard: "pages/dashboard.html",
  customers: "pages/customers.html",
  vendors: "pages/vendors.html",
  riders: "pages/riders.html",
  orders: "pages/orders.html",
  bookings: "pages/eventbooking.html",
  deposits: "pages/deposits.html",
  commission: "pages/commision.html",
  refunds: "pages/refunds.html",
  disputes: "pages/dispute.html",
  analytics: "pages/analytics.html",
  settings: "pages/settings.html",
};

// ===============================
// Load Section
// ===============================
async function loadSection(sectionName) {
  const container = document.getElementById("content-container");

  try {
    const response = await fetch(sections[sectionName]);
    if (!response.ok) throw new Error("Section not found");

    container.innerHTML = await response.text();

    updateActiveMenu(sectionName);
    initializeSectionScripts(sectionName);
  } catch (error) {
    console.error("Error loading section:", error);
    container.innerHTML = `
      <div class="text-center text-red-500 p-8">
        Error loading section. Please try again.
      </div>`;
  }
}

// ===============================
// Highlight Active Menu
// ===============================
function updateActiveMenu(sectionName) {
  const menuItems = document.querySelectorAll(".sidebar-menu li");

  menuItems.forEach((item) => {
    item.classList.remove("bg-white", "bg-opacity-20");

    if (item.dataset.section === sectionName) {
      item.classList.add("bg-white", "bg-opacity-20");
    }
  });
}

// ===============================
// Section Script Initializer
// ===============================
function initializeSectionScripts(sectionName) {
  switch (sectionName) {
    case "dashboard":
      initDashboard();
      break;
    case "customers":
      initCustomers();
      break;
    case "vendors":
      initVendors();
      break;
    case "riders":
      initRiders();
      break;
    case "orders":
      initOrders();
      break;
    case "bookings":
      initBookings();
      break;
    case "deposits":
      initDeposits();
      break;
    case "commission":
      initCommission();
      break;
    case "refunds":
      initRefunds();
      break;
    case "disputes":
      initDisputes();
      break;
    case "analytics":
      initAnalytics();
      break;
    case "settings":
      initSettings();
      break;
  }
}

// ===============================
// Section-Specific Logic
// ===============================
function initDashboard() {
  console.log("Dashboard initialized");
}

function initCustomers() {
  console.log("Customers section initialized");

  const searchInput = document.querySelector(
    'input[placeholder="Search customers..."]'
  );

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      console.log("Searching customers:", e.target.value);
    });
  }
}

function initVendors() {
  console.log("Vendors section initialized");
}

function initRiders() {
  console.log("Riders section initialized");
}

function initOrders() {
  console.log("Orders section initialized");
}

function initBookings() {
  console.log("Bookings section initialized");
}

function initDeposits() {
  console.log("Deposits section initialized");

  const approveButtons = document.querySelectorAll(".approve-deposit");

  approveButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const depositId = e.target
        .closest("tr")
        .querySelector("td")
        .textContent.trim();

      console.log("Approving deposit:", depositId);
    });
  });
}

function initCommission() {
  console.log("Commission section initialized");
}

function initRefunds() {
  console.log("Refunds section initialized");
}

function initDisputes() {
  console.log("Disputes section initialized");
}

function initAnalytics() {
  console.log("Analytics section initialized");
}

function initSettings() {
  console.log("Settings section initialized");

  const saveButtons = document.querySelectorAll("button");

  saveButtons.forEach((btn) => {
    if (btn.textContent.includes("Save Changes")) {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Settings saved successfully!");
      });
    }
  });
}

// ===============================
// Global Event Listeners
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  loadSection("dashboard");

  const menuItems = document.querySelectorAll(".sidebar-menu li");

  menuItems.forEach((item) => {
    item.addEventListener("click", () => {
      loadSection(item.dataset.section);
    });
  });
});

// ===============================
// Utility Functions
// ===============================
function formatCurrency(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN");
}

function showNotification(message, type = "success") {
  const notification = document.createElement("div");

  notification.className = `
    fixed top-4 right-4 p-4 rounded-lg shadow-lg
    ${type === "success" ? "bg-green-500" : "bg-red-500"}
    text-white z-50
  `;

  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => notification.remove(), 3000);
}

// Export globally
window.adminPanel = {
  loadSection,
  formatCurrency,
  formatDate,
  showNotification,
};
