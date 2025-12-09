document.addEventListener("DOMContentLoaded", function () {
    fetch('islas.json')
        .then(response => response.json())
        .then(data => {
            window.islasData = data; // Guardar los datos de las islas en una variable global
        })
        .catch(error => {
            console.error("Error al cargar los datos de las islas:", error);
        });
});

function loadIsland(nombreIsla) {
    const isla = window.islasData.find(i => i.nombre === nombreIsla); // Buscar la isla en el JSON

    if (isla) {
        document.getElementById("isla-nombre").textContent = isla.nombre;
        document.getElementById("isla-imagen").src = isla.imagen;
        document.getElementById("isla-imagen").alt = `Imagen de ${isla.nombre}`;
        document.getElementById("isla-descripcion").textContent = isla.descripcion;
    } else {
        document.getElementById("isla-nombre").textContent = "Isla no encontrada";
        document.getElementById("isla-imagen").src = "";
        document.getElementById("isla-descripcion").textContent = "";
    }
}
