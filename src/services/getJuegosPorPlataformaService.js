import { juegos } from "../../public/data/info.js";

export function getJuegosPorPlataforma(plataforma) {
    return new Promise(resolve => {
        setTimeout(() => {
            const filtrados = juegos.filter(j => j.plataforma === plataforma);
            resolve(filtrados);
        }, 1000);
    });
}
