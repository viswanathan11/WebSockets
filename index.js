import express from "express";
import http from "http";
import path from "path";
import { Server } from "socket.io";
const app = express();
//main server which handles http request
const server = http.createServer(app);
//websocket handleer
const io=new Server(server);
 
io.on("connection",(socket)=>{
    console.log("New User has Connected",socket.id);
    socket.on('user-message',(message)=>{
        console.log("A user said : "+message);
        // send the message to alll the users(emit the message to all user)
        socket.broadcast.emit("message",message);
    })
})

//this creates a static 
app.use(express.static(path.resolve('./public')))
app.get("/",(req,res)=>{
    res.sendFile(path.resolve('./public/index.js'));
})
server.listen(9000,()=>{
    console.log(`server is live on http://localhost:${9000}`);
})