import { io } from "socket.io-client";

const matchId = process.argv[2];

if (!matchId) {
    console.log("Enter match ID");
    process.exit(1);
} 

const socket = io("http://localhost:5000");


socket.on("connect", () => {
    console.log("connected", socket.id);
    socket.emit("join-match", matchId);

})

socket.on("welcome", (data) => {
    console.log(data.message);
});

socket.on("joined", (matchId) => {
    console.log("Watching match:", matchId);
});

socket.on("spectator-joined", (id) => {
    console.log("Spectator joined:", id);
});

socket.on("score-updated", (score) => {
    console.log("score updated:", score);
});

socket.on("score-undo", (score) => {
    console.log("score undo:", score);
});

socket.on("score-reset", (score) => {
    console.log("score reset:", score);
});

socket.on("score-delete", (score) => {
    console.log("score delete:", score);
});

socket.on("score", (score) => {
    console.log("score:", score);
});

socket.on("match-error", (error) => {
    console.log(error);
});

socket.on("disconnect", () => {
    console.log("disconnected", socket.id);
})

