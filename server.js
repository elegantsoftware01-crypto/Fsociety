const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Relay device status to dashboard
    socket.on('device_status', (data) => {
        socket.broadcast.emit('device_status', data);
    });

    // Relay start/stop signals
    socket.on('start_mic', () => {
        console.log('Relaying start_mic signal');
        socket.broadcast.emit('start_mic');
    });

    socket.on('stop_mic', () => {
        console.log('Relaying stop_mic signal');
        socket.broadcast.emit('stop_mic');
    });

    // WebRTC Signaling Relay
    socket.on('offer', (offer) => {
        console.log('Relaying offer');
        socket.broadcast.emit('offer', offer);
    });

    socket.on('answer', (answer) => {
        console.log('Relaying answer');
        socket.broadcast.emit('answer', answer);
    });

    socket.on('ice-candidate', (candidate) => {
        socket.broadcast.emit('ice-candidate', candidate);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Signaling server running on port ${PORT}`);
});
