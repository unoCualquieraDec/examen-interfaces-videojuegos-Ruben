import { valoraciones } from "../../public/data/info.js";

export function getValoracion(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const valor = valoraciones.find(v => v.id === id);
            valor
                ? resolve(valor.puntuacion)
                : reject(`La valoración del juego con id ${id} no existe`);
        }, 900);
    });
}
