
let precio = 400000;


const precioSpan = document.querySelector(".precio-inicial");
const cantidadSpan = document.querySelector(".cantidad");
const totalSpan = document.querySelector(".valor-total");


const botones = document.querySelectorAll("button");
const btnMas = botones[0];
const btnMenos = botones[1];


let cantidad = 0;


precioSpan.innerHTML = precio;
cantidadSpan.innerHTML = cantidad;
totalSpan.innerHTML = 0;


function actualizarTotal() {
  const total = precio * cantidad;
  cantidadSpan.innerHTML = cantidad;
  totalSpan.innerHTML = total;
}


btnMas.addEventListener("click", () => {
  cantidad++;
  actualizarTotal();
});

btnMenos.addEventListener("click", () => {
  if (cantidad > 0) {
    cantidad--;
    actualizarTotal();
  }
});
