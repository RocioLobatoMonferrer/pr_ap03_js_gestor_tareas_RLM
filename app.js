const btnAgregar = document.querySelector("#btnAgregar");
const listaTareas = document.querySelector("#listaTareas");
const tareaInput = document.querySelector("#tareaInput"); 

btnAgregar.addEventListener("click", function(event) {
    añadirTarea();
});

function añadirTarea() {
    if (tareaInput.value.trim() == "") {
        alert("ERROR: Debes añadir algo para crear la tarea");
    } else {
        const tarea = document.createElement("li");
        const borrar = document.createElement("button");
        mostrarTarea(tarea, borrar);
        tareaInput.value = "";
        tarea.addEventListener("click",()=> marcarCompleta(tarea));
        borrar.addEventListener("click",()=> borrarTarea(tarea));
    }
}

const mostrarTarea = function(tarea, borrar) {
    tarea.textContent = tareaInput.value;
    listaTareas.appendChild(tarea);
    borrar.textContent = "Borrar";
    tarea.appendChild(borrar);
}

function marcarCompleta(tarea) {
    tarea.classList.toggle("completada");
}

function borrarTarea(tarea) {
    tarea.remove();
}