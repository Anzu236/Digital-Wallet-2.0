// =========================
// CARGAR CONTACTOS
// =========================

// Obtiene la lista de contactos guardados
let contactos =
JSON.parse(localStorage.getItem("contactos")) || [];

// =========================
// AGREGAR NUEVO CONTACTO
// =========================

// Evento del botón Agregar Contacto
document.getElementById("btnNuevoContacto")
.addEventListener("click", () => {

    // Solicita los datos del nuevo contacto
    const nombre =
    prompt("Nombre y apellido");

    const cbu =
    prompt("CBU");

    const alias =
    prompt("Alias");

    const banco =
    prompt("Banco");

    // Verifica que todos los datos existan
    if(nombre && cbu && alias && banco){

        // Agrega el contacto al arreglo
        contactos.push({
            nombre,
            cbu,
            alias,
            banco
        });

        // Guarda los contactos actualizados
        localStorage.setItem(
            "contactos",
            JSON.stringify(contactos)
        );

        // Actualiza la lista visual
        cargarContactos();
    }
});

// ============================
// MOSTRAR CONTACTOS EN SELECT
// ============================

// Función que llena el desplegable de contactos
function cargarContactos(){

    const lista =
    document.getElementById("contactos");

    // Limpia el contenido anterior
    lista.innerHTML = "";

    // Recorre todos los contactos
    contactos.forEach((contacto, index)=>{

        // Agrega cada contacto como opción
        lista.innerHTML += `
            <option value="${index}">
                ${contacto.nombre}
            </option>
        `;
    });
}

// Carga los contactos al abrir la página
cargarContactos();

// =========================
// ENVIAR DINERO
// =========================

// Evento del botón enviar dinero
document.getElementById("btnEnviarDinero")
.addEventListener("click", ()=>{

    // Obtiene el monto a transferir
    const monto = Number(
        document.getElementById("montoEnviar").value
    );

    // Obtiene el contacto seleccionado
    const indice =
    document.getElementById("contactos").value;

    // Obtiene el saldo actual
    let saldo =
    Number(localStorage.getItem("saldo"));

    // Valida monto positivo
    if(monto <= 0){
        alert("Monto inválido");
        return;
    }

    // Valida saldo suficiente
    if(monto > saldo){
        alert("Saldo insuficiente");
        return;
    }

    // Descuenta el dinero enviado
    saldo -= monto;

    // Guarda el nuevo saldo
    localStorage.setItem("saldo", saldo);

    // Recupera movimientos existentes
    let movimientos =
    JSON.parse(localStorage.getItem("movimientos")) || [];

    // Registra la transferencia
    movimientos.push({
        tipo: "Transferencia",
        destinatario: contactos[indice].nombre,
        monto: monto,
        fecha: new Date().toLocaleString()
    });

    // Guarda movimientos actualizados
    localStorage.setItem(
        "movimientos",
        JSON.stringify(movimientos)
    );

    // Mensaje de confirmación
    alert("Dinero enviado correctamente");

    // Regresa al menú principal
    window.location.href = "menu.html";
});