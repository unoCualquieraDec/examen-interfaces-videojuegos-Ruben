import { getJuego } from "./services/getJuegoService.js";
import { getValoracion } from "./services/getValoracionService.js";
import { getJuegosPorPlataforma } from "./services/getJuegosPorPlataformaService.js";

const btnId = document.getElementById("btn-id");
const btnPlataforma = document.getElementById("btn-plataforma");
const btnIdValoracion = document.getElementById("btn-id-valoracion");
const salida = document.getElementById("salida");

// servicio 1
btnId.onclick = () => {
    const input = prompt("introduce el id del juego (1-12):");
    const id = Number(input);

    if (isNaN(id)) {
        salida.innerHTML = "error: Debes introducir un numero.";
        return;
    }

    getJuego(id)
        .then(juego => {
            salida.innerHTML = `
                Juego encontrado:<br>
                - ID: ${juego.id}<br>
                - Titulo: ${juego.titulo}<br>
                - Plataforma: ${juego.plataforma}
            `;
        })
        .catch(err => salida.innerHTML = err);
};

// servicio 2
btnIdValoracion.onclick = () => {
    const input = prompt("introduce el id del juego (1-12):");
    const id = Number(input);

    Promise.all([getJuego(id), getValoracion(id)])
        .then(([juego, puntuacion]) => {
            salida.innerHTML = `
                Juego y valoracion:<br>
                - ${juego.titulo} (${juego.plataforma})<br>
                - Puntuacion: ${puntuacion} / 10
            `;
        })
        .catch(err => salida.innerHTML = err);
};

// servicio 3
btnPlataforma.onclick = async () => {
    const plataforma = prompt("introduce plataforma (pc, playstation, xbox, nintendo switch):");

    try {
        const juegos = await getJuegosPorPlataforma(plataforma);

        if (juegos.length === 0) {
            salida.innerHTML = "No hay juegos para esa plataforma";
            return;
        }

        let html = `juegos encontrados para "${plataforma}":<br>`;
        juegos.forEach(j => {
            html += `- [${j.id}] ${j.titulo} (${j.plataforma})<br>`;
        });

        salida.innerHTML = html;
    } catch (err) {
        salida.innerHTML = err;
    }
};
