// Obtiene el saldo almacenado en localStorage
const saldo = localStorage.getItem("saldo") || 0;

// Muestra el saldo en pantalla
document.getElementById("saldo").textContent =
"$" + Number(saldo).toLocaleString();

// =========================
// BOTÓN DEPOSITAR
// =========================
document.getElementById("btnDepositar")
.addEventListener("click", () => {

    // Informa al usuario la acción que se realizará
    alert("Redirigiendo a Depósito");

    // Abre la pantalla de depósito
    window.location.href = "deposit.html";
});

// =========================
// BOTÓN ENVIAR DINERO
// =========================
document.getElementById("btnEnviar")
.addEventListener("click", () => {

    alert("Redirigiendo a Enviar Dinero");

    window.location.href = "sendmoney.html";
});

// =========================
// BOTÓN ÚLTIMOS MOVIMIENTOS
// =========================
document.getElementById("btnMovimientos")
.addEventListener("click", () => {

    alert("Redirigiendo a Últimos Movimientos");

    window.location.href = "transactions.html";
});