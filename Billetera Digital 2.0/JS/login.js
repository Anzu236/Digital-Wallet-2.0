/*
localStorage permite guardar información en el navegador.

En este proyecto se utiliza para almacenar:
- Saldo actual de la cuenta.
- Lista de contactos.
- Historial de movimientos.

La información permanece disponible aunque el usuario cambie de página.
*/

// Credenciales de prueba para el inicio de sesión
const usuarioCorrecto = "admin@gmail.com";
const passwordCorrecta = "1234";

// Captura el evento submit del formulario
document.getElementById("loginForm").addEventListener("submit", function(e){

    // Evita que la página se recargue
    e.preventDefault();

    // Obtiene los valores ingresados por el usuario
    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    // Verifica si las credenciales coinciden
    if(usuario === usuarioCorrecto && password === passwordCorrecta){

        alert("Inicio de sesión exitoso");

        // Si es la primera vez que se inicia sesión,
        // se crea un saldo inicial
        if(!localStorage.getItem("saldo")){
            localStorage.setItem("saldo", 100000);
        }

        // Redirecciona al menú principal
        window.location.href = "menu.html";

    }else{

        // Muestra un mensaje de error
        alert("Usuario o contraseña incorrectos");
    }
});