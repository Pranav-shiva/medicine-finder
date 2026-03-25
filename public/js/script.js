const API = "http://localhost:5000/api/medicines";

function handleKey(e) {
  if (e.key === "Enter") searchMedicine();
}

function quickSearch(name) {
  document.getElementById("medicineName").value = name;
  searchMedicine();
}

async function searchMedicine() {
  const name = document.getElementById("medicineName").value.trim();
  if (!name) {
    showToast("Please enter a medicine name.", "error");
    return;
  }

  showLoader(true);
  hideResult();

  try {
    const res = await fetch(`${API}/search?name=${encodeURIComponent(name)}`);
    const data = await res.json();

    showLoader(false);

    if (!res.ok) {
      showToast(data.error || "Medicine not found.", "error");
      return;
    }

    renderResult(data);
  } catch (err) {
    showLoader(false);
    showToast("Cannot reach server. Is it running?", "error");
  }
}

function renderResult(data) {
  document.getElementById("resultName").textContent = data.name;
  document.getElementById("resultCategory").textContent = data.category;
  document.getElementById("resultDescription").textContent =
    data.description || "No description available.";

  const altsList = document.getElementById("alternativesList");
  if (data.alternatives && data.alternatives.length > 0) {
    altsList.innerHTML = data.alternatives
      .map((a) => `<li>${a}</li>`)
      .join("");
  } else {
    altsList.innerHTML = `<li style="color:var(--text-muted)">No alternatives listed.</li>`;
  }

  const sideList = document.getElementById("sideEffectsList");
  if (data.sideEffects && data.sideEffects.length > 0) {
    sideList.innerHTML = data.sideEffects
      .map((s) => `<li>${s}</li>`)
      .join("");
  } else {
    sideList.innerHTML = `<li style="color:var(--text-muted)">No side effects listed.</li>`;
  }

  document.getElementById("resultSection").classList.remove("hidden");
  document.querySelector(".hero").classList.add("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function clearResult() {
  document.getElementById("resultSection").classList.add("hidden");
  document.querySelector(".hero").classList.remove("hidden");
  document.getElementById("medicineName").value = "";
}

function hideResult() {
  document.getElementById("resultSection").classList.add("hidden");
}

function showLoader(show) {
  const loader = document.getElementById("loader");
  if (show) {
    loader.classList.remove("hidden");
  } else {
    loader.classList.add("hidden");
  }
}

function showToast(msg, type = "") {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}
