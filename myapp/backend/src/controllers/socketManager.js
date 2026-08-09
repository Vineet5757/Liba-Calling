import { Server } from "socket.io";
import { Socket } from "socket.io";

let connection = {};
let messages = {};
let timeOnline = {};

export const connectTOsocket = (server) => {
    const io = new Server(server,{
        cors: {
            origin: "*",
            methods: ["GET", "POST"],
            allowHeaders: ["*"],
            credentials: true,
        },
    });
    io.on("connection", (socket) => {
        console.log("a user connected: " + socket.id);
        socket.on("join", (path) => {
            if (connection[path] === undefined) {
                connection[path] = [];
            }

            connection[path].push(socket.id);
            timeOnline[socket.id] = new Date().toISOString();

            for (let a = 0; a < connection[path].length; a++) {
                if (connection[path][a] !== socket.id) {
                    io.to(connection[path][a]).emit("new-user", socket.id, connection[path], timeOnline);
                }
            }

            if (messages[path] !== undefined) {
                for (let a = 0; a < messages[path].length; a++) {
                    io.to(socket.id).emit(
                        "chat-message",
                        messages[path][a]["data"],
                        messages[path][a]["sender"],
                        messages[path][a]["socket-id-sender"]
                    );
                }
            }
        });

        socket.on("signal", (toId, message) => {
            io.to(toId).emit("signal", socket.id, message);
        });

        socket.on("chat-message", (data, sender) => {
            const [matchingRoom, found] = Object.entries(connection).reduce(([room, isfound], [roomkey, roomvalue]) => {
                if(!isfound && roomvalue.includes(socket.id)) {
                    return [roomkey, true];
                }
                return [room, isfound];
            }, ['', false]);

            if(found===true) {
                if (messages[matchingRoom] === undefined) {
                    messages[matchingRoom] = [];
                }
                messages[matchingRoom].push({
                    data: data,
                    sender: sender,
                    "socket-id-sender": socket.id,
                });
                for (let a = 0; a < connection[matchingRoom].length; a++) {
                    if (connection[matchingRoom][a] !== socket.id) {
                        io.to(connection[matchingRoom][a]).emit("chat-message", data, sender, socket.id);
                    }
                }
            }
        });

        socket.on("disconnect", () => {
            let difftime = Math.abs(new Date().toISOString() - timeOnline[socket.id]);
            let key;
            for (const [key, value] of Object.entries(connection)) {
              for (let a = 0; a < value.length; a++) {
                if (value[a] === socket.id) {
                    connection[key].splice(a, 1);
                    delete timeOnline[socket.id];
                    for (let b = 0; b < connection[key].length; b++) {
                        io.to(connection[key][b]).emit("user-disconnected", socket.id, difftime);
                    }
                    if (connection[key].length === 0) {
                        delete connection[key];
                        delete messages[key];
                    }   
                }                       

            }   
        }
    });
    });

    return io;
};
