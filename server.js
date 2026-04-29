import { Server } from 'socket.io';

const io = new Server(3000, {
  cors: { origin: "*" }
});

io.on('connection', (socket) => {
  console.log('AERIS Node Connected:', socket.id);

  socket.on('sos_broadcast', (data) => {
    console.log('🚨 SOS RECEIVED FROM:', data.user);
    // Broadcast to all other connected peers
    socket.broadcast.emit('sos_alert', {
      ...data,
      id: socket.id,
      dist: "0.5km" // In a real production app, calculate based on GPS
    });
    // Send acknowledgement back to the sender
    socket.emit('sos_received', { ack: true });
  });

  socket.on('disconnect', () => {
    console.log('AERIS Node Disconnected:', socket.id);
  });
});

console.log('-------------------------------------------');
console.log('AERIS REAL-TIME MESH SERVER ACTIVE');
console.log('PORT: 3000');
console.log('STATUS: Listening for distress signals...');
console.log('-------------------------------------------');
