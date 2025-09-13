const express = require('express')
const router = express.Router()

// SOMAR
router.get('/somar', (req, res) => {
    const n1 = req.query.n1
    const n2 = req.query.n2
    if (!n1 || !n2) {
        return res.status(400).json({ error: 'Parâmetros inválidos' })
    }

    const numero1 = parseFloat(n1)
    const numero2 = parseFloat(n2)

    if (isNaN(numero1) || isNaN(numero2)) {
        return res.status(400).json({ error: 'Números inválidos' })
    }

    const result = numero1 + numero2
    res.json({ result })
})

// SUBTRAIR
router.get('/subtrair', (req, res) => {
    const { n1, n2 } = req.query
    if (!n1 || !n2) {
        return res.status(400).json({ error: 'Parâmetros inválidos' })
    }

    const numero1 = parseFloat(n1)
    const numero2 = parseFloat(n2)

    if (isNaN(numero1) || isNaN(numero2)) {
        return res.status(400).json({ error: 'Números inválidos' })
    }

    const result = numero1 - numero2
    res.json({ result })
})

// MULTIPLICAR
router.get('/multiplicar', (req, res) => {
    const { n1, n2 } = req.query
    if (!n1 || !n2) {
        return res.status(400).json({ error: 'Parâmetros inválidos' })
    }

    const numero1 = parseFloat(n1)
    const numero2 = parseFloat(n2)

    if (isNaN(numero1) || isNaN(numero2)) {
        return res.status(400).json({ error: 'Números inválidos' })
    }

    const result = numero1 * numero2
    res.json({ result })
})

// DIVIDIR
router.get('/dividir', (req, res) => {
    const { n1, n2 } = req.query
    if (!n1 || !n2) {
        return res.status(400).json({ error: 'Parâmetros inválidos' })
    }

    const numero1 = parseFloat(n1)
    const numero2 = parseFloat(n2)

    if (isNaN(numero1) || isNaN(numero2)) {
        return res.status(400).json({ error: 'Números inválidos' })
    }

    if (numero2 === 0) {
        return res.status(400).json({ error: 'Divisão por zero não permitida' })
    }

    const result = numero1 / numero2
    res.json({ result })
})

// exportar o roteador
module.exports = router
