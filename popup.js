const toggle = document.getElementById("toggle");

document.querySelectorAll("[data-i18n]").forEach(el => {
  el.textContent = chrome.i18n.getMessage(el.dataset.i18n);
});

// Load saved state (default: enabled)
chrome.storage.sync.get({ enabled: true }, ({ enabled }) => {
  toggle.checked = enabled;
});

// Save on change
toggle.addEventListener("change", () => {
  chrome.storage.sync.set({ enabled: toggle.checked });
  document.getElementById("refresh-note").style.display = "block";
});
