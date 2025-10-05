
const precioEl = document.querySelector('#precio');
const cantidadEl = document.querySelector('#cantidad');
const totalEl = document.querySelector('#total');
const btnMas = document.querySelector('#btnMas');
const btnMenos = document.querySelector('#btnMenos');

function leerPrecioBase() {
  const data = precioEl.dataset.precio;
  if (data && /[0-9]/.test(data)) {
    const n = Number(String(data).replace(/\D+/g, ''));
    if (!Number.isNaN(n)) return n;
  }
  
  const txt = precioEl.textContent || precioEl.innerText || '';
  const soloDigitos = txt.replace(/\./g, '').replace(/[^\d]/g, '');
  const n = Number(soloDigitos);
  return Number.isNaN(n) ? 0 : n;
}

const precioBase = leerPrecioBase(); 


let cantidad = Number(cantidadEl.textContent) || 1;


function formatearCLP(numero) {
  return new Intl.NumberFormat('es-CL').format(numero);
}


function actualizarUI() {

  cantidad = Math.max(0, Math.floor(Number(cantidad) || 0));
  cantidadEl.textContent = String(cantidad);

  const total = cantidad * precioBase;
  totalEl.textContent = `${formatearCLP(total)} CLP`;
}


btnMas.addEventListener('click', () => {
  cantidad += 1;
  actualizarUI();
});

btnMenos.addEventListener('click', () => {
  if (cantidad > 0) {
    cantidad -= 1;
    actualizarUI();
  }
});

actualizarUI();
