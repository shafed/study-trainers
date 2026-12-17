(() => {
  const key = "study-trainers-theme";
  const values = ["auto", "light", "dark"];
  const root = document.documentElement;
  let mode = "auto";
  try { const saved = localStorage.getItem(key); if (values.includes(saved)) mode = saved; } catch {}
  let select;
  function apply(next) {
    mode = values.includes(next) ? next : "auto";
    if (mode === "auto") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", mode);
    if (select) select.value = mode;
  }
  apply(mode);
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
  document.addEventListener("DOMContentLoaded", () => {
    const host = document.querySelector(".trainer-nav") || document.querySelector("main > header") || document.querySelector(".trainer-session");
    if (!host) return;
    const label = document.createElement("label");
    label.className = "trainer-theme-control";
    label.textContent = "Тема";
    select = document.createElement("select");
    select.setAttribute("aria-label", "Тема");
    for (const [value, text] of [["auto", "Системная"], ["light", "Светлая"], ["dark", "Тёмная"]]) {
      select.add(new Option(text, value));
    }
    select.value = mode;
    select.addEventListener("change", () => {
      apply(select.value);
      try { localStorage.setItem(key, mode); } catch {}
    });
    label.append(select);
    host.append(label);
  }, {once: true});
})();
