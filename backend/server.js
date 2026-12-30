import { createServer } from "node:http";
import { app, matches } from "./app.js"
import { Server } from "socket.io";
import { connectDB } from "./config/db.js";
import Match from "./models/Match.js";

const server = createServer(app);

const io = new Server(server);

app.set("io", io);

io.on("connection", (socket) => {
    console.log("Connected", socket.id);

    socket.emit("welcome", {
        message: "Welcome to Gully Cricket"
    });

    socket.on("join-match", (matchId) => {
        const matchScore = matches.find(obj => obj.id === matchId);
        if (matchScore) {
            socket.join(matchId);
            console.log(`${socket.id} joined ${matchId}`);
            socket.emit("joined", matchId);
            io.to(matchId).emit("spectator-joined", socket.id);
            socket.emit("score", matchScore);
        } else return socket.emit("match-error", "Match not found");
    })


    socket.on("disconnect", () => {
        console.log("disconnected", socket.id);
    });
});


await connectDB();

const savedMatches = await Match.find().lean();

matches.push(...savedMatches);

server.listen(5000, () => {
    console.log('Server started on 5000')
})

