const jwt = require("jsonwebtoken");
const appEvents = require("../utils/events");

const configureChat = (io) => {
    // Every socket must provide a valid JWT before connecting.
    io.use((socket, next) => {
        try {
            const token = socket.handshake.auth.token;
            if (!token) return next(new Error("Authentication token required"));
            socket.user = jwt.verify(token, process.env.JWT_SECRET);
            next();
        } catch (error) {
            next(new Error("Invalid or expired token"));
        }
    });

    io.on("connection", (socket) => {
        console.log(`User connected: ${socket.user.email}`);

        socket.on("joinRoom", (roomName) => {
            if (typeof roomName !== "string" || !roomName.trim()) return;
            const room = roomName.trim().slice(0, 40);
            socket.join(room);
            socket.emit("joinedRoom", { room, message: `Joined ${room}` });
        });

        socket.on("chatMessage", (data) => {
            if (!data || typeof data.room !== "string" ||
                typeof data.text !== "string" || !data.text.trim()) return;

            const message = {
                room: data.room.trim().slice(0, 40),
                username: socket.user.email,
                text: data.text.trim().slice(0, 1000),
                time: new Date().toISOString()
            };

            appEvents.emit("chat:message", message);
            io.to(message.room).emit("newMessage", message);
        });

        socket.on("disconnect", () => {
            console.log(`User disconnected: ${socket.user.email}`);
        });
    });
};

module.exports = configureChat;
