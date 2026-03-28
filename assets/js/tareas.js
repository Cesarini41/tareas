// Espera a que la página cargue
document.addEventListener('DOMContentLoaded', function() {
    const contenido = document.getElementById('contenido');

    // === Tarea 1 ===
    const tarea1 = document.createElement('div');
    tarea1.textContent = "Tarea 1: ¡Hola mundo desde JS!";
    contenido.appendChild(tarea1);

    // === Tarea 2 ===
    const tarea2 = document.createElement('div');
    tarea2.textContent = "Tarea 2: Sumar 2 + 3 = " + (2 + 3);
    contenido.appendChild(tarea2);

    // === Tarea 3 ===
    const tarea3 = document.createElement('div');
    let nombre = "Cesar";
    tarea3.textContent = `Tarea 3: Hola ${nombre}, bienvenido a tus tareas JS`;
    contenido.appendChild(tarea3);
});