// PackShowcase: navigation, theme, gallery filtering, preview modal and form validation.
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("themeToggle");
  if (localStorage.getItem("packshowcase-theme") === "dark") document.body.classList.add("dark-mode");
  if (themeToggle) {
    themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀" : "☾";
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const dark = document.body.classList.contains("dark-mode");
      localStorage.setItem("packshowcase-theme", dark ? "dark" : "light");
      themeToggle.textContent = dark ? "☀" : "☾";
    });
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuToggle && nav) menuToggle.addEventListener("click", () => nav.classList.toggle("show"));

  // Gallery search and category filter (DOM manipulation).
  const search = document.getElementById("designSearch");
  const filter = document.getElementById("categoryFilter");
  const cards = [...document.querySelectorAll(".design-card")];
  const resultCount = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");
  function filterGallery() {
    const query = (search?.value || "").trim().toLowerCase();
    const category = filter?.value || "all";
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.dataset.name.includes(query) || card.textContent.toLowerCase().includes(query);
      const matchesCategory = category === "all" || card.dataset.category === category;
      const show = matchesText && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    if (resultCount) resultCount.textContent = `${visible} design${visible === 1 ? "" : "s"}`;
    if (noResults) noResults.hidden = visible !== 0;
  }
  search?.addEventListener("input", filterGallery);
  filter?.addEventListener("change", filterGallery);

  // Accept category from category page links, e.g. gallery.html?category=food
  const params = new URLSearchParams(window.location.search);
  const categoryParam = params.get("category");
  if (categoryParam && filter) {
    filter.value = categoryParam;
    filterGallery();
  }

  // Quick preview modal.
  const modal = document.getElementById("previewModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalClose = document.getElementById("modalClose");
  function closeModal() {
    modal?.classList.remove("open");
    modal?.setAttribute("aria-hidden", "true");
  }
  document.querySelectorAll(".preview-btn").forEach(button => {
    button.addEventListener("click", () => {
      if (!modal) return;
      modalTitle.textContent = button.dataset.title || "Packaging design";
      modalDescription.textContent = button.dataset.description || "";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
    });
  });
  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  // Submit form
  const form = document.getElementById("designForm");
  const error = document.getElementById("formError");
  const success = document.getElementById("formSuccess");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    error.textContent = "";
    success.textContent = "";
    const name = document.getElementById("designerName").value.trim();
    const email = document.getElementById("designerEmail").value.trim();
    const title = document.getElementById("designTitle").value.trim();
    const category = document.getElementById("designCategory").value;
    const description = document.getElementById("designDescription").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (name.length < 2) error.textContent = "Please enter a name with at least 2 characters.";
    else if (!emailPattern.test(email)) error.textContent = "Please enter a valid email address.";
    else if (title.length < 3) error.textContent = "Design title must be at least 3 characters.";
    else if (!category) error.textContent = "Please select a product category.";
    else if (description.length < 10) error.textContent = "Description must be at least 10 characters.";
    else {
      success.textContent = `Thank you, ${name}! Your concept “${title}” has been validated. (Demo only; it is not sent to a server.)`;
      form.reset();
    }
  });
});
