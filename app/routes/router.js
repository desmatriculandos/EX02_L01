const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("pages/index", {
        retorno: null,
        valores: {
            numero: "",
        },
        ehValido: true,
    });
});

router.post("/semana", (req, res) => {
    const numero = Number(req.body.numero);
    let diaDaSemana = "";
    let ehValido = true;

    switch (numero) {
        case 1:
            diaDaSemana = "Domingo";
            break;
        case 2:
            diaDaSemana = "Segunda-Feira";
            break;
        case 3:
            diaDaSemana = "Terça-Feira";
            break;
        case 4:
            diaDaSemana = "Quarta-Feira";
            break;
        case 5:
            diaDaSemana = "Quinta-Feira";
            break;
        case 6:
            diaDaSemana = "Sexta-Feira";
            break;
        case 7:
            diaDaSemana = "Sábado";
            break;
        default:
            ehValido = false;
    }

    const resultadoJson = { diaDaSemana: diaDaSemana };
    res.render("pages/index", {
        retorno: resultadoJson,
        valores: {
            numero: req.body.numero,
        },
        ehValido: ehValido,
    });
});

module.exports = router;

