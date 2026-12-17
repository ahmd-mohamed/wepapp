// The three big lines work as tabs. Without JavaScript they are plain links
// that jump to each panel, and all panels stay visible.
document.documentElement.classList.add("js");

const tabs = Array.from(document.querySelectorAll(".line"));
const panels = Array.from(document.querySelectorAll(".panel"));

function show(tab, moveFocus) {
  tabs.forEach((item) => {
    const active = item === tab;
    item.setAttribute("aria-selected", String(active));
    item.tabIndex = active ? 0 : -1;
  });

  panels.forEach((panel) => {
    panel.hidden = panel.id !== tab.getAttribute("aria-controls");
  });

  if (moveFocus) {
    tab.focus();
  }
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", (event) => {
    event.preventDefault();
    show(tab, false);
  });

  tab.addEventListener("keydown", (event) => {
    let next = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = tabs[(index + 1) % tabs.length];
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = tabs[(index - 1 + tabs.length) % tabs.length];
    }

    if (next) {
      event.preventDefault();
      show(next, true);
    }
  });
});

// Open the panel named in the address (for example ai-security.html#attack)
const fromHash = tabs.find(
  (tab) => "#" + tab.getAttribute("aria-controls") === window.location.hash
);
show(fromHash || tabs[0], false);
