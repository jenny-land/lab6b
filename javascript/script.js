/* ==============================================
 Navigation & Page Routing

   Introduces showPage(id) — the function that
   makes this a Single Page Application (SPA).

   1. Remove 'active' class from every .page-section
      → CSS hides them all (display:none)
   2. Add 'active' class to the target section
      → CSS shows just that one (display:block)
   3. Update nav button highlight to match
   4. Scroll back to top smoothly
============================================== */

/* ── Page routing ── */
function showPage(id) {
  // Hide all pages
  document
    .querySelectorAll(".page-section")
    .forEach((s) => s.classList.remove("active"));

  // Show the requested page
  const target = document.getElementById(id);
  if (target) target.classList.add("active");

  // Update nav active state
  document
    .querySelectorAll(".nav-links button")
    .forEach((b) => b.classList.remove("active"));
  const navBtn = document.getElementById("nav-" + id);
  if (navBtn) navBtn.classList.add("active");

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ── Initialise: show home page on load ── */
showPage("home");
