// Leer o iniciar historial
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

// Función para actualizar tabla y total
function actualizarPantalla() {
    let tabla = document.getElementById("tabla");
    let total = 0;
    tabla.innerHTML = "";

    movimientos.forEach(m => {
        let fila = `
            <tr>
                <td>${m.tipo}</td>
                <td>$${m.cantidad}</td>
            </tr>
        `;
        tabla.innerHTML += fila;

        // sumar si es ahorro, restar si es retiro
        total += (m.tipo === "Ahorro") ? m.cantidad : -m.cantidad;
    });

    document.getElementById("total").textContent = total;
}

// Guardar en localStorage
function guardarLS() {
    localStorage.setItem("movimientos", JSON.stringify(movimientos));
}

// Evento: Meter dinero
document.getElementById("btnGuardar").addEventListener("click", () => {
    let cantidad = Number(document.getElementById("cantidad").value);

    movimientos.push({ tipo: "Ahorro", cantidad });
    guardarLS();
    actualizarPantalla();
});

// Evento: Retirar dinero
document.getElementById("btnRetirar").addEventListener("click", () => {
    let cantidad = Number(document.getElementById("cantidad").value);

    let totalActual = movimientos.reduce((acc, m) =>
        acc + (m.tipo === "Ahorro" ? m.cantidad : -m.cantidad), 0);

    if (cantidad > totalActual) {
        alert("No puedes retirar más de lo que tienes.");
        return;
    }

    movimientos.push({ tipo: "Retiro", cantidad });
    guardarLS();
    actualizarPantalla();
});

// Cargar pantalla al abrir
actualizarPantalla();
