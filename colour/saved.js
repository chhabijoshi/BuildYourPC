// 🔁 Prevent showing stale page when navigating back
window.addEventListener("pageshow", (event) => {
  const navType = performance.getEntriesByType("navigation")[0]?.type;

  if (event.persisted || navType === "back_forward") {
    window.location.reload();
  }
});

// 🛒 Open modal for remove or buy
function openModal(action, product, id) {
  currentAction = action;
  currentProduct = product;
  currentId = id;

  modalTitle.textContent = action === "remove" ? "Remove Item?" : "Confirm Purchase";
  modalText.textContent =
    action === "remove"
      ? `Are you sure you want to remove "${product}" from your cart?`
      : `Do you want to buy "${product}" now?`;

  modal.style.display = "flex";
}

// ✅ Handle confirm button
confirmBtn.addEventListener("click", () => {
  modal.style.display = "none";

  if (currentAction === "remove") {
    // Redirect to backend remove route
    window.location.href = `/BuildYourPC/SystemBuild/cart/remove/${currentId}?removed=true`;
  } else if (currentAction === "buy") {
    // Redirect to backend buy route
    window.location.href = `/BuildYourPC/SystemBuild/buy/${currentId}`;
  }
});

// ❌ Handle cancel button
cancelBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// 🔲 Close modal when clicking outside it
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// 🍞 Toast popup utility
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);

  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 2000);
}

// ✅ Show toast only once after redirect
if (window.location.search.includes("removed=true")) {
  showToast("✅ Item removed successfully!");

  // Remove ?removed=true from URL so it doesn’t reappear on reload
  if (window.history.replaceState) {
    const cleanUrl = window.location.pathname;
    window.history.replaceState({}, document.title, cleanUrl);
  }
}

