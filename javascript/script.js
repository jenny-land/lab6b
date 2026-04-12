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

Hero & Quick Help

   Adds triggerToast(msg) — notification slides up 
   from the corner.

   1. Set toast text
   2. Add '.show' class  CSS opacity:1 + slide up
   3. After 3.5 seconds, remove '.show' fades out
   4. clearTimeout ensures rapid clicks reset the timer
============================================== */

/* ── Page routing ── */
function showPage(id) {
  document
    .querySelectorAll(".page-section")
    .forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  document
    .querySelectorAll(".nav-links button")
    .forEach((b) => b.classList.remove("active"));
  const navBtn = document.getElementById("nav-" + id);
  if (navBtn) navBtn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ── Toast notification ── */
let toastTimer;

function triggerToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show"); // trigger CSS transition (opacity 0 → 1)
  clearTimeout(toastTimer); // reset if called again quickly
  toastTimer = setTimeout(() => el.classList.remove("show"), 3500);
}

/* ── Init - show home on load── */
showPage("home");
