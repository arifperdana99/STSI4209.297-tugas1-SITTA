/* =====================================================
   SITTA - Shared Application Utilities (app.js)
   ===================================================== */

"use strict";

/* ===== SESSION MANAGEMENT ===== */
function checkAuth() {
  var user = getUserSession();
  if (!user) { window.location.href = "login.html"; return null; }
  return user;
}

function getUserSession() {
  try { return JSON.parse(localStorage.getItem("sitaUser")); } catch(e) { return null; }
}

function logout() {
  if (confirm("Apakah Anda yakin ingin keluar dari SITTA?")) {
    localStorage.removeItem("sitaUser");
    window.location.href = "login.html";
  }
}

/* ===== MODAL ===== */
function openModal(id) {
  var el = document.getElementById(id);
  if (el) { el.classList.add("active"); document.body.style.overflow = "hidden"; }
}

function closeModal(id) {
  var el = document.getElementById(id);
  if (el) { el.classList.remove("active"); document.body.style.overflow = ""; }
}

document.addEventListener("click", function(e) {
  if (e.target.classList.contains("modal-overlay")) {
    e.target.classList.remove("active");
    document.body.style.overflow = "";
  }
});

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-overlay.active").forEach(function(m) {
      m.classList.remove("active");
      document.body.style.overflow = "";
    });
  }
});

/* ===== TOAST ===== */
function showToast(msg, type, dur) {
  type = type || "success";
  dur  = dur  || 3500;
  var icons = { success: "✅", error: "❌", warning: "⚠️", info: "ℹ️" };
  var cont = document.getElementById("toastContainer");
  if (!cont) {
    cont = document.createElement("div");
    cont.id = "toastContainer";
    cont.className = "toast-container";
    document.body.appendChild(cont);
  }
  var t = document.createElement("div");
  t.className = "toast toast-" + type;
  t.innerHTML = "<span style='font-size:1.1rem'>" + (icons[type]||"ℹ️") + "</span><span>" + msg + "</span>";
  cont.appendChild(t);
  requestAnimationFrame(function() { requestAnimationFrame(function() { t.classList.add("show"); }); });
  setTimeout(function() { t.classList.remove("show"); setTimeout(function() { t.remove(); }, 400); }, dur);
}

/* ===== GREETING ===== */
function getGreeting() {
  var h = new Date().getHours();
  if (h >= 4  && h < 11) return { salam: "Selamat Pagi",  icon: "🌅" };
  if (h >= 11 && h < 15) return { salam: "Selamat Siang", icon: "☀️" };
  if (h >= 15 && h < 19) return { salam: "Selamat Sore",  icon: "🌤️" };
  return                         { salam: "Selamat Malam", icon: "🌙" };
}

/* ===== FORMAT HELPERS ===== */
function formatDate(s) {
  if (!s || s === "-") return "-";
  var d = new Date(s);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function formatDateShort(s) {
  if (!s || s === "-") return "-";
  var d = new Date(s);
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}

function getStatusBadge(status) {
  var map = {
    "Terkirim":          "badge-success",
    "Dikirim":           "badge-success",
    "Dalam Perjalanan":  "badge-warning",
    "Diproses":          "badge-info",
    "Pending":           "badge-secondary",
    "Dibatalkan":        "badge-danger"
  };
  return map[status] || "badge-secondary";
}

/* ===== RENDER USER INFO IN HEADER ===== */
function renderUserNav() {
  var user = getUserSession();
  if (!user) return;
  var nameEl   = document.getElementById("userName");
  var roleEl   = document.getElementById("userRole");
  var avatarEl = document.getElementById("userAvatar");
  if (nameEl)   nameEl.textContent   = user.nama;
  if (roleEl)   roleEl.textContent   = user.role;
  if (avatarEl) avatarEl.textContent = user.nama.charAt(0).toUpperCase();
}

/* ===== ACTIVE NAV LINK ===== */
function setActiveNav() {
  var page = window.location.pathname.split("/").pop();
  document.querySelectorAll("[data-page]").forEach(function(el) {
    el.classList.toggle("active", el.getAttribute("data-page") === page);
  });
}
