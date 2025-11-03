const modalConfig = document.getElementById("modal-configuracoes");
const btnConfig = document.getElementById("btn-config");

btnConfig?.addEventListener("click", () => {
  modalConfig.classList.remove("hidden");
});

document.querySelectorAll(".close-btn").forEach(btn => {
  btn.addEventListener("click", () => modalConfig.classList.add("hidden"));
});
modalConfig?.addEventListener("click", e => {
  if (e.target.id === "modal-configuracoes") modalConfig.classList.add("hidden");
});

// Som
document.getElementById("toggle-som")?.addEventListener("change", e => {
  localStorage.setItem("somAtivado", e.target.checked);
});

// Noturno
document.getElementById("toggle-noturno")?.addEventListener("change", e => {
  document.documentElement.classList.toggle("dark", e.target.checked);
  localStorage.setItem("modoNoturno", e.target.checked);
});

// Contraste
document.getElementById("toggle-contraste")?.addEventListener("change", e => {
  document.body.classList.toggle("high-contrast", e.target.checked);
  localStorage.setItem("contraste", e.target.checked);
});

// Fonte
document.getElementById("seletor-fonte")?.addEventListener("change", e => {
  document.body.style.fontSize = e.target.value + "px";
  localStorage.setItem("fonte", e.target.value);
});

// Carregar preferências
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("somAtivado") === "true") document.getElementById("toggle-som").checked = true;
  if (localStorage.getItem("modoNoturno") === "true") {
    document.getElementById("toggle-noturno").checked = true;
    document.documentElement.classList.add("dark");
  }
  if (localStorage.getItem("contraste") === "true") {
    document.getElementById("toggle-contraste").checked = true;
    document.body.classList.add("high-contrast");
  }
  if (localStorage.getItem("fonte")) {
    document.getElementById("seletor-fonte").value = localStorage.getItem("fonte");
    document.body.style.fontSize = localStorage.getItem("fonte") + "px";
  }
});
