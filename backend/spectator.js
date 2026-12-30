import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

socket.on("connection", ()=>{
    console.log("connected", socket.id);
})

socket.on("disconnect", ()=>{
    console.log("disconnected", socket.id);
})

