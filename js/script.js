let carrito = 0;

// Se ejecuta cuando le dan clic a "Comprar"
function comprar(celular) {
  carrito = carrito + 1;
  document.getElementById("carrito").textContent = carrito;
  document.getElementById("aviso").textContent = "Agregaste " + celular + " al carrito";
}

// Validación del formulario
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const telefono = document.getElementById("telefono").value;
  const mensaje = document.getElementById("mensaje");

  if (nombre == "" || correo == "" || telefono == "") {
    mensaje.textContent = "Por favor llena todos los campos";
    mensaje.style.color = "red";
  } else if (!correo.includes("@")) {
    mensaje.textContent = "El correo no es válido";
    mensaje.style.color = "red";
  } else if (telefono.length != 10) {
    mensaje.textContent = "El teléfono debe tener 10 números";
    mensaje.style.color = "red";
  } else {
    mensaje.textContent = "Gracias " + nombre + ", te contactaremos pronto";
    mensaje.style.color = "green";
    formulario.reset();
  }
});
