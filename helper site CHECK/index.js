const express = require('express')
const bodyParser = require('body-parser')

const app = express()

app.use(bodyParser.json());
var urlencodedParser = bodyParser.urlencoded({extended: false})
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/./index.html")
})
app.post('/resposta', urlencodedParser, (req, res) => {
    reload(req.body.name, req.body.password)
    res.send('Cadastro realizado')

    if(dbLets.effectCommand == false){
        res.send('Cadastro negado!!, nome já existente')
    }
})
app.listen(5000, () => {
    console.log("Server open in port 5000: https://localhost:5000")
})

const express = require('express')
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const { INTEGER } = require('sequelize');

let dbLets = {
    idValue: 0,
    effectCommand: true
}

let number = 0
let name
let password = ''
//const engine = require('./.html/.script')

const app = express()
app.use(bodyParser.json());
var urlencodedParser = bodyParser.urlencoded({extended: false})

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/.html/index.html")
})

app.post('/resposta', urlencodedParser, (req, res) => {
    reload(req.body.name, req.body.password)
    res.send('Cadastro realizado')

    if(dbLets.effectCommand == false){
        res.send('Cadastro negado!!, nome já existente')
    }
})

app.listen(3000, () => {
    console.log("Server open in port 3000: https://localhost:3000")
})


let conn = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_node"
})
var connectionD = false
conn.connect((err) => {
    if(err){
        connectionD = false
        console.log("databade failed !!!", err);
    }
    else{

        connectionD = true
 
        
        console.log("Connected to database");
    }
})
let resInsertId = ""

// SQL_COMMANDfunc --------------------------------------------------------------
// That function does a automation in command creation in the database
// and showing the result for us.  
function sqlCommand(sql){
    conn.query(sql, (err, result) =>{
        console.log("This is result of operation: "+result);
        console.log("=========================================================");
    })
}
// ------------------------------------------------------------------------------
// RELOAD -----------------------------------------------------------------------
    // That function is responsible for do the introducing html values in the database
    // and get the values, thus updating the database.
function reload(nameV, passwordV){
    sqlCommand("insert into tb_registerUser(nm_email, cd_password) values ('"+nameV+"', '"+passwordV+"');")       
    sqlCommand("select nm_email from tb_registerUser;")
    conn.query("select nm_email from tb_registerUser;", (err, result) =>{
        if(result.insertId != undefined){
            console.log(result.insertId);
            var res = result.insertId
            console.log("Value of insertIds: "+res);
        }
    })
    
}
// ------------------------------------------------------------------------------


