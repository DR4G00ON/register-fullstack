const crypto = require('crypto');

// Exemplo de uso da criptografia
const message = 'Este é um exemplo de mensagem';
const secret = 'a secret key';
const iv = crypto.randomBytes(16); // Geração de um IV (Vetor de Inicialização)
// Cria um objeto de cifra
const cipher = crypto.createCipher('aes-256-cbc', secret, iv);
let encrypted = cipher.update(message, 'utf8', 'hex');
encrypted += cipher.final('hex');

console.log(encrypted)
const express = require('express')
const bodyParser = require('body-parser')

const app = express()

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended: false}));
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/.html/index.html")
})
app.post('/request', (req, res) =>  {
    res.write('wdjewydf')
})
app.listen(3000, () => {
    console.log("Server open in port 3000: https://localhost:3000")
})