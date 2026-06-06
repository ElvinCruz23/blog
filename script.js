function mostrar_inicio() {
    document.querySelector(".main").style.display = "block";
    document.querySelector(".formulario").style.display = "none";
}

function mostrar_formulario() {
    document.querySelector(".main").style.display = "none";
    document.querySelector(".formulario").style.display = "block";
}

const formulario = document.getElementById("form");
const contenedor = document.getElementById("plantilla-card");

const info = [];

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    const datos = {
        nombre: document.getElementById("nombre").value,
        descripcion: document.getElementById("descripcion").value,
        contenido: document.getElementById("contenido").value,
        imagen: URL.createObjectURL(document.getElementById("imagen").files[0])
    };
    console.log(datos);
    info.push(datos);

    const card = document.createElement("div");

    card.classList.add("card", "c-a");

    card.innerHTML = `
        <h2 class="nombre">${datos.nombre}</h2>
        <p class="descripcion">${datos.descripcion}</p>
        <img class="imagen" src="${datos.imagen}" alt="${datos.nombre}">
        <p class="contenido">${datos.contenido}</p>
    `;

    contenedor.appendChild(card);
    
    mostrar_inicio();
    formulario.reset();
});





















