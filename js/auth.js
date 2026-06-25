// js/auth.js - Validación de Administrador para Bank JCID

document.getElementById("login-form").addEventListener("submit", function(event) {
    event.preventDefault(); 

    let emailIngresado = document.getElementById("email").value;
    let passwordIngresada = document.getElementById("password").value;

    // Credenciales exactas solicitadas
    let emailCorrecto = "admin@admin.com";
    let passwordCorrecta = "admin";

    if (emailIngresado === emailCorrecto && passwordIngresada === passwordCorrecta) {
        localStorage.setItem("usuarioLogueado", "Administrador"); 
        alert("¡Acceso concedido como Administrador!");
        window.location.href = "menu.html";
    } else {
        alert("Error: Usuario o contraseña incorrectos. Revisa el cuadro de asistencia abajo.");
    }
});