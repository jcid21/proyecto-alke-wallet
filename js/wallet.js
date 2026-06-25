// js/wallet.js - Gestión de Dinero para Bank JCID

// Inicializar Saldo de la Wallet
if (localStorage.getItem("saldo") === null) {
    localStorage.setItem("saldo", "500000"); 
}

function actualizarInterfaz() {
    // 1. Mostrar Saldo
    let display = document.getElementById("saldo-display");
    if (display) {
        let saldo = parseFloat(localStorage.getItem("saldo"));
        display.innerText = "$" + saldo.toLocaleString("es-CL");
    }

    // 2. Personalizar Saldo / Nombre de Bienvenida
    let saludo = document.getElementById("saludo-usuario");
    let nombre = localStorage.getItem("usuarioLogueado") || "Usuario";
    if (saludo) {
        saludo.innerHTML = `Hola, <span class="text-warning">${nombre}</span> 👋`;
    }
}

// Escuchar el evento de Depósito
let depositForm = document.getElementById("deposit-form");
if (depositForm) {
    depositForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let montoInput = document.getElementById("amount");
        let monto = parseFloat(montoInput.value);

        if (monto > 0) {
            let saldoActual = parseFloat(localStorage.getItem("saldo"));
            localStorage.setItem("saldo", (saldoActual + monto).toString());

            alert(`¡Depósito exitoso! Has cargado $${monto.toLocaleString("es-CL")}`);
            window.location.href = "menu.html";
        }
    });
}

// Ejecutar automáticamente al cargar cualquier página conectada
document.addEventListener("DOMContentLoaded", actualizarInterfaz);

// --- LÓGICA AGREGADA PARA LOS 3 DESTINATARIOS Y TRANSFERENCIAS ---

// 1. Detectar clics en la lista de contactos para autorrellenar el formulario
let contactButtons = document.querySelectorAll(".contact-btn");
let searchInput = document.getElementById("search-contact");

contactButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        // Remover clase activa de todos y ponerla en el seleccionado
        contactButtons.forEach(btn => btn.classList.remove("border-warning"));
        this.classList.add("border-warning");
        
        // Copiar el nombre al input
        let nombreContacto = this.getAttribute("data-name");
        searchInput.value = nombreContacto;
    });
});

// 2. Controlar el envío de dinero (Restar saldo)
let sendMoneyForm = document.getElementById("send-money-form");
if (sendMoneyForm) {
    sendMoneyForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let destinatario = searchInput.value;
        let montoTransferir = parseFloat(document.getElementById("send-amount").value);
        let saldoActual = parseFloat(localStorage.getItem("saldo"));

        if (!destinatario) {
            alert("Por favor, selecciona primero un destinatario de la lista.");
            return;
        }

        if (montoTransferir > saldoActual) {
            alert(`Error: Saldo insuficiente. Tu saldo actual es de $${saldoActual.toLocaleString("es-CL")}, no puedes transferir $${montoTransferir.toLocaleString("es-CL")}.`);
        } else if (montoTransferir > 0) {
            // Restar el dinero y guardar en LocalStorage
            let nuevoSaldo = saldoActual - montoTransferir;
            localStorage.setItem("saldo", nuevoSaldo.toString());

            alert(`¡Transferencia Exitosa!\nHas enviado $${montoTransferir.toLocaleString("es-CL")} a ${destinatario}.`);
            
            // Redirigir al menú principal para ver el descuento reflejado
            window.location.href = "menu.html";
        } else {
            alert("Por favor, ingresa un monto válido mayor a 0.");
        }
    });
}