import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const matchId = process.argv[2];

socket.on("connect", ()=>{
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



socket.on("disconnect", ()=>{
    console.log("disconnected", socket.id);
})

