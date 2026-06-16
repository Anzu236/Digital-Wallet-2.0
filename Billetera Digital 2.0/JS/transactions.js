// Obtiene todos los movimientos almacenados
const movimientos =
JSON.parse(localStorage.getItem("movimientos")) || [];

// Obtiene la lista HTML donde se mostrarán
const lista =
document.getElementById("listaMovimientos");

// Recorre los movimientos desde el más reciente
movimientos.reverse().forEach(movimiento => {

    // Crea un elemento de lista
    const li =
    document.createElement("li");

    // Muestra la información del movimiento
    li.textContent =
    `${movimiento.fecha} - ${movimiento.tipo} - $${movimiento.monto}`;

    // Agrega el movimiento a la lista visual
    lista.appendChild(li);
});