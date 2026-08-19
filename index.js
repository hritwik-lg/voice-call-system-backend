const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();

app.get("/",(req,res)=>{
  res.send("Welcome to the WebRTC signaling server");
})
app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST']
}));

const server = http.createServer(app);

const io = new Server(server, {
path: '/socket.io/callapi/',
  cors: {
    origin: '*', methods: ['GET', 'POST'],
  }
});

io.on('connection', socket => {
  console.log(`🔌 New connection: ${socket.id}`);

  socket.on('join', roomId => {
    socket.join(roomId);
    console.log(`📥 ${socket.id} joined room: ${roomId}`);
  });

  socket.on('offer', ({ offer, roomId }) => {
    socket.to(roomId).emit('offer', { offer });
  });

  socket.on('answer', ({ answer, roomId }) => {
    socket.to(roomId).emit('answer', { answer });
  });

  socket.on('ice-candidate', ({ candidate, roomId }) => {
    socket.to(roomId).emit('ice-candidate', { candidate });
  });

  socket.on('disconnect', () => {
    console.log(`❌ Disconnected: ${socket.id}`);
  });
});

server.listen(3001,"0.0.0.0", () => {
  console.log('🚀 Server listening on port 3001');
});
