const $ = (id) => document.getElementById(id);

const modal = $("loginModal");
$("openLogin").addEventListener("click", () => { modal.hidden = false; });
$("closeLogin").addEventListener("click", () => { modal.hidden = true; });
modal.addEventListener("click", (event) => { if (event.target === modal) modal.hidden = true; });

function updateProfile() {
  const user = JSON.parse(localStorage.getItem("rr_demo_user") || "null");
  $("profileName").textContent = user ? user.name : "Guest user";
  $("profileEmail").textContent = user ? user.email : "Welcome";
  $("openLogin").textContent = user ? "Signed in" : "Sign in";
  $("signOutBtn").hidden = !user;
}
updateProfile();

$("loginForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = $("email").value.trim();
  const name = email.split("@")[0] || "Community member";
  localStorage.setItem("rr_demo_user", JSON.stringify({ name, email }));
  $("loginMessage").textContent = "Demo sign-in successful on this device.";
  updateProfile();
  setTimeout(() => { modal.hidden = true; $("loginMessage").textContent = ""; }, 900);
});

$("signOutBtn").addEventListener("click", () => {
  localStorage.removeItem("rr_demo_user");
  updateProfile();
});

function updateRequestCount() {
  const requests = JSON.parse(localStorage.getItem("rr_demo_requests") || "[]");
  $("requestCount").textContent = String(requests.length).padStart(2, "0");
}
updateRequestCount();

document.querySelectorAll("[data-category]").forEach((link) => {
  link.addEventListener("click", () => {
    $("category").value = link.dataset.category;
  });
});

$("requestForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const requests = JSON.parse(localStorage.getItem("rr_demo_requests") || "[]");
  requests.push({
    category: $("category").value,
    details: $("details").value.trim(),
    createdAt: new Date().toISOString()
  });
  localStorage.setItem("rr_demo_requests", JSON.stringify(requests));
  $("requestForm").reset();
  $("formMessage").textContent = "Your demo request was saved in this browser.";
  updateRequestCount();
});
