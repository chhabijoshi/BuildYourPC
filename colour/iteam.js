const toggleBtn = document.getElementById("toggle-btn");
const overlay = document.getElementById("overlay");
let dark = false;

toggleBtn.addEventListener("click", () => {
  dark = !dark;

  if (dark) {
    overlay.style.opacity = "0.9";
    overlay.style.visibility = "visible";
    toggleBtn.textContent = "🌙";
  } else {
    overlay.style.opacity = "0";
    overlay.style.visibility = "hidden";
    toggleBtn.textContent = "☀️";
  }
});


  const totalPages = 50;  // total number of pages
  const visiblePages = 6; // how many pages shown at a time
  let currentPage = 1;    // ✅ start from page 1 (blue by default)

  const paginationList = document.getElementById("paginationList");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  function renderPagination() {
    paginationList.innerHTML = "";
    let start = Math.max(1, currentPage - Math.floor(visiblePages / 2));
    let end = Math.min(totalPages, start + visiblePages - 1);

    if (end - start < visiblePages - 1) {
      start = Math.max(1, end - visiblePages + 1);
    }

    for (let i = start; i <= end; i++) {
      const li = document.createElement("li");
      li.innerHTML = `<a href="#">${i}</a>`;

      // ✅ make active page blue
      if (i === currentPage) li.classList.add("active");

      li.addEventListener("click", () => {
        currentPage = i;
        renderPagination();
      });

      paginationList.appendChild(li);
    }

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages;
  }

  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderPagination();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      renderPagination();
    }
  });

  renderPagination(); // ✅ initial render with page 1 active

