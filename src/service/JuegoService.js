import { Router } from "express";

const JuegoRouter = Router(); 

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function crearPartida(nombre) {
    const nuevoId = partidas.length > 0 
        ? Math.max(...partidas.map(r => r.id)) + 1 
        : 1;

    const numero = randomInt(1, 10);

    const nuevaPartida = {
        id: nuevoId,
        jugador: nombre,
        numeroSecreto: numero,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    return nuevaPartida;
}

// 1. Registrar una nueva partida
JuegoRouter.post("/", (req, res) => {
    const { jugador } = req.body;

    if (!jugador || jugador.trim() === "") {
        return res.status(400).json({ message: "El nombre del jugador es obligatorio" });
    }

    const partidaCreada = crearPartida(jugador);
    res.status(201).json(partidaCreada);
});

// 2. Consultar todas las partidas
JuegoRouter.get("/", (req, res) => {
    res.status(200).json(partidas);
});

// 3. Adivinar número
JuegoRouter.patch("/:id", (req, res) => {
    const id = req.params.id;
    const { numero } = req.body;

    if (numero === undefined) {
        return res.status(400).json({ message: "El número es obligatorio" });
    }

    // Buscar la partida por ID
    const partida = partidas.find(p => p.id === parseInt(id));
    if (!partida) {
        return res.status(404).json({ message: "Partida no encontrada" });
    }

    // Validar que no esté finalizada
    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ message: "No se puede volver a jugar cuando una partida ya esta finalizada" });
    }

    // Incrementar el contador de intentos
    partida.intentos++;

    // Comparar el número ingresado con el número secreto
    if (numero < partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es mayor" });
    } else if (numero > partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es menor" });
    } else {
        partida.estado = "FINALIZADA";
        partida.ganado = true;
        return res.status(200).json({ 
            message: "LE ATINASTE AL NÚMERO :0",
            partida 
        });
    }
});

export default JuegoRouter;