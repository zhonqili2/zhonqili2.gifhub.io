// Mostrar solo la sección elegida
function mostrarSeccion(id) {
  document.querySelectorAll(".seccion").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
}

// --- SILLÓN ---
document.getElementById("sillon").addEventListener("submit", function(e) {
  e.preventDefault();
  let ancho = parseFloat(document.getElementById("sillon-ancho").value);
  let alto = parseFloat(document.getElementById("sillon-alto").value);
  let prof = parseFloat(document.getElementById("sillon-profundidad").value);
  let vol = ancho * alto * prof;
  document.getElementById("resultado-sillon").style.display = "block";
  document.getElementById("resultado-sillon").innerHTML =
    `<b>Volumen:</b> ${vol} cm³`;
});

// --- CAMA ---
document.getElementById("cama").addEventListener("submit", function(e) {
  e.preventDefault();
  let ancho = parseFloat(document.getElementById("cama-ancho").value);
  let alto = parseFloat(document.getElementById("cama-alto").value);
  let largo = parseFloat(document.getElementById("cama-largo").value);
  let vol = ancho * alto * largo;
  document.getElementById("resultado-cama").style.display = "block";
  document.getElementById("resultado-cama").innerHTML =
    `<b>Volumen:</b> ${vol} cm³`;
});

// --- MESA ---
document.getElementById("mesa").addEventListener("submit", function(e) {
  e.preventDefault();
  let ancho = parseFloat(document.getElementById("mesa-ancho").value);
  let largo = parseFloat(document.getElementById("mesa-largo").value);
  let altura = parseFloat(document.getElementById("mesa-altura").value);
  let vol = ancho * largo * altura;
  document.getElementById("resultado-mesa").style.display = "block";
  document.getElementById("resultado-mesa").innerHTML =
    `<b>Volumen:</b> ${vol} cm³`;
});

