import { createServer } from "node:http";
import { app } from "./app.js"
import { Server } from "socket.io";

const server = createServer(app);

const io = new Server(server);

io.on("connection",(socket)=>{
    console.log("Connected", socket.id);

    socket.on("disconnect",()=>{
        console.log("disconnected", socket.id);
    });
});

server.listen(5000, () => {
    console.log('Server started on 5000')
})

