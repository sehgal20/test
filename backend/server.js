import { createServer } from "node:http";
import { app, matches } from "./app.js"
import { Server } from "socket.io";

const server = createServer(app);

const io = new Server(server);

app.set("io", io);

io.on("connection", (socket) => {
    console.log("Connected", socket.id);

    socket.emit("welcome", {
        message: "Welcome to Gully Cricket"
    });

    socket.on("join-match", (matchId) => {

        io.to(matchId).emit("spectator-joined", socket.id);
        console.log(`${socket.id} joined ${matchId}`);
        const matchScore = matches.find(obj => obj.id === matchId);
        if (matchScore) {
            socket.emit("score", matchScore);
            socket.join(matchId);
        } else return socket.emit("match-error", "Match not found");

        socket.emit("joined", matchId);
    })


    socket.on("disconnect", () => {
        console.log("disconnected", socket.id);
    });
});

server.listen(5000, () => {
    console.log('Server started on 5000')
})

