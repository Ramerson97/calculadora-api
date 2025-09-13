// iport express
const express = require('express')
// cria uma intancia do aplication express
const app = express()
// import o intermediario que configura o cors
const cors = require('cors')
// abilita para chegar requisão de qualquer origem
app.use(cors())

// iporte roteador de calculadora 
const CalculadoraRouter = require('./routes/Calculadora')
// configurar minha aplicção para usar o roteador de calculadora
app.use("/", CalculadoraRouter)
 
//execute minha aplicação na portq 3000
app.listen(3000, ()=> {
    console.log('API rodando em http://localhost:3000')
})
