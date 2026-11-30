
const botonAbrir = document.getElementById("botonAbrir");
const inicio = document.getElementById("inicio");
const sorpresa = document.getElementById("sorpresa");

let lluviaIniciada = false;

botonAbrir.addEventListener("click", abrirSorpresa);

function abrirSorpresa() {

    // Ocultar pantalla inicial
    inicio.classList.add("oculto");

    // Mostrar contenido
    sorpresa.classList.add("visible");

    // Evitar iniciar varias lluvias
    if (!lluviaIniciada) {
        lluviaIniciada = true;
        iniciarLluvia();
    }
}

function iniciarLluvia() {

    const flores = ["🌸", "🌺", "🌹", "💮", "🌷"];

    const intervalo = setInterval(() => {

        crearPetalo(flores);

    }, 350);

    // Detener la creación después de 30 segundos
    setTimeout(() => {
        clearInterval(intervalo);
    }, 30000);
}

function crearPetalo(flores) {

    const petalo = document.createElement("div");

    petalo.classList.add("petalo-caida");

    petalo.textContent =
        flores[Math.floor(Math.random() * flores.length)];

    // Posición horizontal aleatoria
    petalo.style.left = Math.random() * 100 + "vw";

    // Tamaño aleatorio
    petalo.style.fontSize =
        (16 + Math.random() * 22) + "px";

    // Duración de caída
    const duracion = 5 + Math.random() * 5;

    petalo.style.animationDuration = duracion + "s";

    document.body.appendChild(petalo);

    // Eliminar cuando termina la animación
    setTimeout(() => {
        petalo.remove();
    }, duracion * 1000);
}
