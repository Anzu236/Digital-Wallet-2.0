// Captura el envío del formulario de depósito
document.getElementById("depositForm")
.addEventListener("submit", function(e){

    // Evita que la página se recargue
    e.preventDefault();

    // Obtiene el monto ingresado
    const monto = Number(
        document.getElementById("monto").value
    );

    // Valida que el monto sea mayor a cero
    if(monto <= 0){
        alert("Ingrese un monto válido");
        return;
    }

    // Obtiene el saldo actual
    let saldo = Number(localStorage.getItem("saldo"));

    // Suma el monto depositado
    saldo += monto;

    // Guarda el nuevo saldo
    localStorage.setItem("saldo", saldo);

    // Recupera los movimientos anteriores
    let movimientos =
        JSON.parse(localStorage.getItem("movimientos")) || [];

    // Agrega el nuevo movimiento
    movimientos.push({
        tipo: "Depósito",
        monto: monto,
        fecha: new Date().toLocaleString()
    });

    // Guarda la lista actualizada
    localStorage.setItem(
        "movimientos",
        JSON.stringify(movimientos)
    );

    // Informa que el depósito fue exitoso
    alert("Depósito realizado");

    // Regresa al menú principal
    window.location.href = "menu.html";
});