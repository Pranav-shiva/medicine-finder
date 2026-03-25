const API = "http://localhost:5000/api/medicines";

let allMedicines = [];

// =====================
// LOAD ALL MEDICINES
// =====================

async function loadMedicines() {
  try {
    const res = await fetch(`${API}/all`);
    const data = await res.json();
    allMedicines = data;
    renderMedicines(allMedicines);
    document.getElementById("totalCount").textContent = allMedicines.length;
  } catch (err) {
    showToast("Failed to load medicines. Is the server running?", "error");
  } finally {
    document.getElementById("medicineListLoader").style.display = "none";
  }
}

// =====================
// RENDER MEDICINE CARDS
// =====================

function renderMedicines(medicines) {
  const grid = document.getElementById("medicineGrid");
  const empty = document.getElementById("emptyState");

  if (!medicines || medicines.length === 0) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }

  empty.classList.add("hidden");

  grid.innerHTML = medicines
    .map((m) => {
      const altsToShow = (m.alternatives || []).slice(0, 3);
      const extra = (m.alternatives || []).length - altsToShow.length;
      const altChips = altsToShow
        .map((a) => `<span class="alt-chip">${a}</span>`)
        .join("");
      const moreChip =
        extra > 0 ? `<span class="alt-chip more">+${extra} more</span>` : "";

      return `
        <div class="med-card" id="card-${m._id}">
          <div class="med-card-header">
            <h3 class="med-card-name">${m.name}</h3>
            <div class="med-card-actions">
              <button class="action-btn edit" onclick="openEditModal('${m._id}')">✏️</button>
              <button class="action-btn delete" onclick="deleteMedicine('${m._id}', '${m.name}')">🗑</button>
            </div>
          </div>
          <div class="med-card-category">${m.category}</div>
          ${m.description ? `<p class="med-card-desc">${m.description}</p>` : ""}
          <div class="med-card-alts">
            ${altChips}${moreChip}
            ${!altChips ? `<span class="alt-chip more">No alternatives</span>` : ""}
          </div>
        </div>
      `;
    })
    .join("");
}

// =====================
// FILTER
// =====================

function filterMedicines() {
  const q = document.getElementById("filterInput").value.toLowerCase();
  const filtered = allMedicines.filter(
    (m) =>
      m.name.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q)
  );
  renderMedicines(filtered);
}

// =====================
// ADD MEDICINE
// =====================

async function addMedicine() {
  const name = document.getElementById("name").value.trim();
  const category = document.getElementById("category").value.trim();
  const description = document.getElementById("description").value.trim();
  const alternatives = document.getElementById("alternatives").value.trim();
  const sideEffects = document.getElementById("sideEffects").value.trim();

  if (!name || !category) {
    showFormMessage("formMessage", "Name and category are required.", "error");
    return;
  }

  setSubmitLoading(true);
  clearFormMessage("formMessage");

  try {
    const res = await fetch(`${API}/add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, category, description, alternatives, sideEffects }),
    });

    const data = await res.json();

    if (!res.ok) {
      showFormMessage("formMessage", data.error || "Failed to add.", "error");
    } else {
      showFormMessage("formMessage", `✅ "${name}" added successfully!`, "success");
      clearAddForm();
      await loadMedicines();
      showToast(`${name} added!`, "success");
    }
  } catch (err) {
    showFormMessage("formMessage", "Server error. Try again.", "error");
  } finally {
    setSubmitLoading(false);
  }
}

function clearAddForm() {
  ["name", "category", "description", "alternatives", "sideEffects"].forEach(
    (id) => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    }
  );
}

function setSubmitLoading(loading) {
  const btn = document.querySelector(".admin-submit-btn");
  const text = document.getElementById("btnText");
  const loader = document.getElementById("btnLoader");
  btn.disabled = loading;
  if (loading) {
    text.classList.add("hidden");
    loader.classList.remove("hidden");
  } else {
    text.classList.remove("hidden");
    loader.classList.add("hidden");
  }
}

// =====================
// DELETE MEDICINE
// =====================

async function deleteMedicine(id, name) {
  if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;

  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    const data = await res.json();

    if (!res.ok) {
      showToast(data.error || "Failed to delete.", "error");
    } else {
      showToast(`${name} deleted.`, "success");
      // Remove card from DOM immediately
      const card = document.getElementById(`card-${id}`);
      if (card) card.remove();
      allMedicines = allMedicines.filter((m) => m._id !== id);
      document.getElementById("totalCount").textContent = allMedicines.length;
      if (allMedicines.length === 0) {
        document.getElementById("emptyState").classList.remove("hidden");
      }
    }
  } catch (err) {
    showToast("Server error.", "error");
  }
}

// =====================
// EDIT MODAL
// =====================

function openEditModal(id) {
  const med = allMedicines.find((m) => m._id === id);
  if (!med) return;

  document.getElementById("editId").value = med._id;
  document.getElementById("editName").value = med.name;
  document.getElementById("editCategory").value = med.category;
  document.getElementById("editDescription").value = med.description || "";
  document.getElementById("editAlternatives").value = (med.alternatives || []).join(", ");
  document.getElementById("editSideEffects").value = (med.sideEffects || []).join(", ");

  clearFormMessage("editMessage");
  document.getElementById("editModal").classList.remove("hidden");
}

function closeEditModal() {
  document.getElementById("editModal").classList.add("hidden");
}

function closeModal(e) {
  if (e.target === document.getElementById("editModal")) closeEditModal();
}

async function saveEdit() {
  const id = document.getElementById("editId").value;
  const name = document.getElementById("editName").value.trim();
  const category = document.getElementById("editCategory").value.trim();
  const description = document.getElementById("editDescription").value.trim();
  const alternatives = document.getElementById("editAlternatives").value.trim();
  const sideEffects = document.getElementById("editSideEffects").value.trim();

  if (!name || !category) {
    showFormMessage("editMessage", "Name and category are required.", "error");
    return;
  }

  try {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, category, description, alternatives, sideEffects }),
    });

    const data = await res.json();

    if (!res.ok) {
      showFormMessage("editMessage", data.error || "Update failed.", "error");
    } else {
      showToast(`${name} updated!`, "success");
      closeEditModal();
      await loadMedicines();
    }
  } catch (err) {
    showFormMessage("editMessage", "Server error.", "error");
  }
}

// =====================
// HELPERS
// =====================

function showFormMessage(id, msg, type) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.className = `form-message ${type}`;
  el.classList.remove("hidden");
}

function clearFormMessage(id) {
  const el = document.getElementById(id);
  el.textContent = "";
  el.classList.add("hidden");
}

function showToast(msg, type = "") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.classList.remove("show"), 3500);
}

// =====================
// INIT
// =====================

document.addEventListener("DOMContentLoaded", () => {
  loadMedicines();

  // Allow Enter key to submit add form
  document.getElementById("adminForm").addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
      addMedicine();
    }
  });
});
