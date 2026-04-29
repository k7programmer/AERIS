const io = require('socket.io')(3000, {
  cors: { origin: "*" } // Allows your React app to connect from any port
});

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // When a user triggers SOS, broadcast it to everyone ELSE
  socket.on('sos_broadcast', (data) => {
    console.log('SOS Received from:', data.user);
    socket.broadcast.emit('sos_alert', {
      ...data,
      id: socket.id,
      dist: "0.5km" // In a real app, you'd calculate this
    });
  });

  socket.on('disconnect', () => console.log('User disconnected'));
});

console.log('Socket.io server running on port 3000');