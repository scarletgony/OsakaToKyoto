function closeAll(container) {
  container.querySelectorAll(".plan-summary[aria-expanded='true']").forEach((btn) => {
    const detailsId = btn.getAttribute("aria-controls");
    const details = detailsId ? document.getElementById(detailsId) : null;
    btn.setAttribute("aria-expanded", "false");
    if (details) details.hidden = true;
  });
}

function openItem(button) {
  const detailsId = button.getAttribute("aria-controls");
  const details = detailsId ? document.getElementById(detailsId) : null;
  button.setAttribute("aria-expanded", "true");
  if (details) details.hidden = false;
}

function toggleItem(button) {
  const container = button.closest("[data-plan]");
  if (!container) return;

  const isOpen = button.getAttribute("aria-expanded") === "true";
  closeAll(container);
  if (!isOpen) openItem(button);
}

function wirePlan() {
  const container = document.querySelector("[data-plan]");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const button = e.target.closest(".plan-summary");
    if (!button || !container.contains(button)) return;
    toggleItem(button);
  });

  container.addEventListener("keydown", (e) => {
    const button = e.target.closest(".plan-summary");
    if (!button || !container.contains(button)) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    toggleItem(button);
  });
}

function openFromHash() {
  const id = window.location.hash?.slice(1);
  if (!id) return;

  const target = document.getElementById(id);
  if (!target) return;

  const btn = target.querySelector(".plan-summary");
  const container = target.closest("[data-plan]");
  if (!btn || !container) return;

  closeAll(container);
  openItem(btn);

  window.setTimeout(() => {
    target.scrollIntoView({ block: "start", behavior: "smooth" });
  }, 50);
}

window.addEventListener("DOMContentLoaded", () => {
  wirePlan();
  openFromHash();
});

window.addEventListener("hashchange", () => {
  openFromHash();
});

