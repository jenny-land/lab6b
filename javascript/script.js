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

  Hydration: Layout & Accordions

   Adds two new functions:
   • toggleAccordion(bodyId, btn) — opens/closes
     the accordion component
   • toggleExpand(panelId, btn)   — toggles the
     "Deeper explanation" panel

    • Master delegated click handler

  Toolkit & Checklist

    Adds functions: toggleCheck(id),  toggleLowEnergy(sw) 

    master click:  .checklist-item, [data-le]  — clicks the LE switch
    
============================================== */

/* ── Page routing  ──
   Hides all .page-section elements, then shows
   the one whose id matches the requested page. */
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

/* ── Toast notification (from Step 04) ──
   Shows & hides message for 3.5 sec bottom-right,
 */
let toastTimer;
function triggerToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3500);
}

/* ── Accordion toggle ──
   Opens or closes one accordion body. */
function toggleAccordion(bodyId, btn) {
  const body = document.getElementById(bodyId);
  const open = body.classList.toggle("open");
  btn.classList.toggle("open", open);
  btn.setAttribute("aria-expanded", open);
}

/* ── Expand panel toggle ──
   "Deeper explanation"  */
function toggleExpand(panelId, btn) {
  const panel = document.getElementById(panelId);
  const open = panel.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
  btn.textContent = open ? "💡 Hide explanation" : "💡 Deeper explanation";
}

/* Checklist toggle ──
   Adds or removes .checked on the list item.
   css for color change*/
function toggleCheck(id) {
  document.getElementById(id).classList.toggle("checked");
}

/* Low Energy Mode */
function toggleLowEnergy(sw) {
  document.body.classList.toggle("low-energy", sw.checked);
}

/* ──Master click handler ──
Better way
   Instead of onclick="" on every element, we
   attach ONE listener to the document and use
   .closest() to check what was actually clicked.

   Order matters
   */
document.addEventListener("click", function (e) {
  /* Accordion trigger */
  const trigger = e.target.closest(".accordion-trigger");
  if (trigger) {
    toggleAccordion(trigger.dataset.target, trigger);
    return;
  }

  /* Expand / deeper-explanation button */
  const expandBtn = e.target.closest(".expand-btn");
  if (expandBtn) {
    toggleExpand(expandBtn.dataset.target, expandBtn);
    return;
  }

  /* Checklist items — toggle their checked state */
  const checkItem = e.target.closest(".checklist-item");
  if (checkItem) {
    toggleCheck(checkItem.id);
    return;
  }

  /* Low Energy Mode button (data-le attribute) ──
     Flips the hidden checkbox and calls toggleLowEnergy. */
  const leBtn = e.target.closest("[data-le]");
  if (leBtn) {
    const sw = document.getElementById("le-switch");
    sw.checked = !sw.checked;
    toggleLowEnergy(sw);
    return;
  }

  /* Navigation — any element with data-page */
  const pageEl = e.target.closest("[data-page]");
  if (pageEl) {
    showPage(pageEl.dataset.page);
    return;
  }

  /* Toast message — any element with data-toast */
  const toastEl = e.target.closest("[data-toast]");
  if (toastEl) {
    triggerToast(toastEl.dataset.toast);
    return;
  }
});

/* ── Init: show the home page on load ── */
showPage("home");
