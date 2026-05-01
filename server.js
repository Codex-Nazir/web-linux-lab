const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const pty = require("node-pty");

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
    console.log("User connected");

    const containerName = "lab_" + socket.id;

const shell = pty.spawn("docker", [
    "run",
    "--name", containerName,
    "-it",
    "--rm",
    "--memory=256m",
    "--cpus=0.5",
    "cyberlab",
    "bash"
], {
    name: "xterm-color",
    cols: 80,
    rows: 30,
});

    shell.onData(data => socket.emit("output", data));
    socket.on("input", data => shell.write(data));

   socket.on("disconnect", () => {
    shell.kill();

    const { exec } = require("child_process");
    exec(`docker rm -f ${containerName}`);
});
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});