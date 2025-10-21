function sumar() {
  const n1 =parseFloat(document.getElementById("num1").value);
  const n2 =parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").textContent = "Por favor, ingresa números válidos.";
    return;
  }

  const suma = n1 + n2;
  document.getElementById("resultado").textContent = suma;
}

function restar() {
  const n1 =parseFloat(document.getElementById("num1").value);
  const n2 =parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").textContent = "Por favor, ingresa números válidos.";
    return;
  }

  const resta = n1 - n2;
  document.getElementById("resultado").textContent = resta;
}

function multiplicar() {
  const n1 =parseFloat(document.getElementById("num1").value);
  const n2 =parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").textContent = "Por favor, ingresa números válidos.";
    return;
  }

  const multi = n1 * n2;
  document.getElementById("resultado").textContent = multi;
}
function dividir() {
  const n1 = parseFloat(document.getElementById("num1").value);
  const n2 = parseFloat(document.getElementById("num2").value);

  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("resultado").textContent = "Por favor, ingresa números válidos.";
    return;
  }

  if (n2 === 0) {
    document.getElementById("resultado").textContent = "No se puede dividir entre 0.";
    return;
  }

  const div = n1 / n2;
  document.getElementById("resultado").textContent = div;
}