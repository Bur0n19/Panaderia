const express = require("express")
const mysql= require("mysql2")
var bodyParser=require('body-parser')
var app=express()

var con=mysql.createConnection({
    host:'bur0n19.bullnodes.com',
    user:'bur0n19bullnodes_root',
    password:'P4ntr019_',
    database:'bur0n19bullnodes_panaderia'
})

con.connect();

app.use(bodyParser.json())

app.use(bodyParser.urlencoded({
    extended:true
}))
app.use(express.static('public'))

app.post('/agregarUsuario',(req,res)=>{
        let nombre=req.body.nombre
        let id=req.body.id

        con.query('INSERT INTO usuario (id_usuario, nombre) VALUES (?, ?)', [id, nombre], (err, respuesta, fields) => {
            if (err) {
                console.log("Error al conectar", err);
                return res.status(500).send("Error al conectar");
            }
           
            return res.send(`<h1>Nombre:</h1> ${nombre}`);
        });
   
})

app.listen(1000,()=>{
    console.log('Servidor escuchando en el puerto 1000 //localhost:1000')
})

//fun consultar


app.get('/obtenerUsuario',(req,res)=>{
    con.query('select * from usuario', (err,respuesta, fields)=>{
        if(err)return console.log('ERROR: ', err);

        let userHTML=``;
        respuesta.forEach(user => {
            userHTML += `<tr><td>${user.id_usuario}</td><td>${user.nombre}</td></tr>`
        });

        return res.send(`<table>
                <tr>
                    <th>id</th>
                    <th>Nombre:</th>
                <tr>
                ${userHTML}
                </table>`
        );
    });
});

app.post('/borrarUsuario', (req, res) => {
    const id = req.body.id; // El ID del usuario a eliminar viene en el cuerpo de la solicitud
    console.log("hola")
    con.query('DELETE FROM usuario WHERE nombre = ?', [id], (err, resultado, fields) => {

        if (err) {
            console.error('Error al borrar el usuario:', err);
            return res.status(500).send("Ingresa un nombre que este en la lista de usuarios");
        }
        if (resultado.affectedRows === 0) {
            return res.status(404).send("Usuario no encontrado");
        }
        return res.send(`Usuario ${id} borrado correctamente`);
    });
});

app.post('/actualizarUsuario', (req, res) => {
    const nombre = req.body.nombre;
    const nuevoNombre = req.body.nuevoNombre;

    con.query('UPDATE usuario SET nombre = ? WHERE nombre = ?', [nuevoNombre, nombre], (err, resultado, fields) => {
        if (err) {
            console.error('Error al actualizar el usuario:', err);
            return res.status(500).send("Error al actualizar el usuario");
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).send("Usuario no encontrado");
        }

        return res.send(`Usuario con ID ${nombre} actualizado. Nuevo nombre: ${nuevoNombre}`);
    });
});