import { createServer } from "node:http";
import { app } from "./app.js"
import { Server } from "socket.io";
import { connectDB } from "./config/db.js";
import Match from "./models/Match.js";
import cors from 'cors';


const server = createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173"
    }
});
app.set("io", io);

io.on("connection", (socket) => {
    console.log("Connected", socket.id);

    socket.emit("welcome", {
        message: "Welcome to Gully Cricket"
    });

    socket.on("join-match", async (matchId) => {

        try {
            if (typeof matchId !== "string" || !matchId.trim()) {
                return socket.emit("match-error", "Invalid match ID");
            }

            const matchScore = await Match.findOne({
                id: matchId
            }).lean();

            if (!matchScore) {
                return socket.emit("match-error", "Match not found");
            }

            await socket.join(matchId);

            console.log(`${socket.id} joined ${matchId}`);

            socket.emit("joined", matchId);

            io.to(matchId).emit("spectator-joined", socket.id);

            socket.emit("score", matchScore);

        } catch (error) {
            console.error(error);
            socket.emit("match-error", "Unable to fetch match");
        }
    });


    socket.on("disconnect", () => {
        console.log("disconnected", socket.id);
    });
});


await connectDB();

server.listen(5000, () => {
    console.log('Server started on 5000')
})

