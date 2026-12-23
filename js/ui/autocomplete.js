function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Lightweight, accessible searchable autocomplete combobox (zero dependencies).
 */
export function createAutocomplete({
  inputEl,
  listEl,
  getItems,
  renderItem,
  getSearchText,
  getDisplayText,
  onSelect,
  maxItems = 14
}) {
  let activeIndex = -1;
  let currentMatches = [];
  let selectedItem = null;

  function close() {
    listEl.classList.add("hidden");
    inputEl.setAttribute("aria-expanded", "false");
    activeIndex = -1;
  }

  function renderList(query = "") {
    const q = query.trim().toLowerCase();
    const items = getItems();
    currentMatches = q
      ? items.filter(item => getSearchText(item).toLowerCase().includes(q))
      : items;
    currentMatches = currentMatches.slice(0, maxItems);

    if (!currentMatches.length) {
      listEl.innerHTML = `<div class="ac-empty">No matches found</div>`;
    } else {
      listEl.innerHTML = currentMatches
        .map((item, idx) =>
          `<div class="ac-item${idx === activeIndex ? " active" : ""}" role="option" data-ac-idx="${idx}">${renderItem(item)}</div>`
        )
        .join("");
    }

    listEl.classList.remove("hidden");
    inputEl.setAttribute("aria-expanded", "true");
  }

  function pick(idx) {
    const item = currentMatches[idx];
    if (!item) return;
    selectedItem = item;
    inputEl.value = getDisplayText(item);
    close();
    if (onSelect) onSelect(item);
  }

  function updateActive(newIdx) {
    if (!currentMatches.length) return;
    activeIndex = (newIdx + currentMatches.length) % currentMatches.length;
    const nodes = listEl.querySelectorAll(".ac-item");
    nodes.forEach((n, i) => n.classList.toggle("active", i === activeIndex));
    nodes[activeIndex]?.scrollIntoView({ block: "nearest" });
  }

  inputEl.addEventListener("focus", () => renderList(inputEl.value));
  inputEl.addEventListener("input", () => {
    selectedItem = null;
    activeIndex = -1;
    renderList(inputEl.value);
  });

  inputEl.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (listEl.classList.contains("hidden")) renderList(inputEl.value);
      updateActive(activeIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      updateActive(activeIndex - 1);
    } else if (event.key === "Enter") {
      if (!listEl.classList.contains("hidden") && currentMatches.length) {
        event.preventDefault();
        pick(activeIndex >= 0 ? activeIndex : 0);
      }
    } else if (event.key === "Escape") {
      close();
    }
  });

  listEl.addEventListener("mousedown", event => {
    const row = event.target.closest("[data-ac-idx]");
    if (!row) return;
    event.preventDefault();
    pick(Number(row.dataset.acIdx));
  });

  document.addEventListener("click", event => {
    if (event.target !== inputEl && !listEl.contains(event.target)) {
      close();
    }
  });

  return {
    getSelected: () => selectedItem,
    clear: () => {
      selectedItem = null;
      inputEl.value = "";
      close();
    },
    setSelected: item => {
      selectedItem = item;
      inputEl.value = item ? getDisplayText(item) : "";
    }
  };
}

export { esc };
