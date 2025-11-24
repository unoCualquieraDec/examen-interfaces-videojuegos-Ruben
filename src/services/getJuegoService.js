import { juegos } from "../../public/data/info.js";

export function getJuego(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const juego = juegos.find(j => j.id === id);

            if (juego) {
                resolve(juego);
            } else {
                reject("el juego con ese id no existe");
            }

        }, 800);
    });
}
