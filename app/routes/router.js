const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.get("/", function (req, res) {
    res.render("pages/index", { "erros": null, valores: { "numero": "" }, retorno: null, ehValido: true });
});

router.post("/semana", [
    body("numero").isInt({ min: 1, max: 7 }).withMessage("O número deve ser um inteiro entre 1 e 7.")],
    function (req, res) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            console.log(errors);
            return res.render("pages/index", { "erros": errors, "valores": req.body, retorno: null, ehValido: false });
        }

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
            erros: null,
            retorno: resultadoJson,
            valores: {
                numero: req.body.numero,
            },
            ehValido: ehValido,
        });
    });

module.exports = router;

