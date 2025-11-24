const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

io.on("connection", socket => {

    // Quando o usuário entra
    socket.on("usuario entrou", nome => {
        socket.nomeUsuario = nome;
        io.emit("usuario entrou", nome);  // <-- AGORA MANDA PARA TODOS
    });

    // Quando o usuário manda mensagem
    socket.on("chat message", dados => {
        io.emit("chat message", dados);
    });

    // Quando o usuário sai
    socket.on("disconnect", () => {
        if (socket.nomeUsuario) {
            io.emit("usuario saiu", socket.nomeUsuario); // <-- AGORA MANDA PARA TODOS
        }
    });
});

http.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});