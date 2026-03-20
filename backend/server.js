const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});
// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const progressRoutes = require('./routes/progressRoutes');
const planRoutes = require('./routes/planRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/plan', planRoutes);

// MongoDB Connection
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tanmay_placement_tracker';

// Socket.io Logic
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // User joins a placement cell
  socket.on('join-cell', (cellName) => {
    socket.join(cellName);
    console.log(`User ${socket.id} joined placement cell: ${cellName}`);
  });

  // Focus Timer updates
  socket.on('timer-update', (data) => {
    // data: { cellName, userId, status: 'started'|'paused'|'stopped', timeRemaining }
    // Broadcast to everyone else in the same cell
    socket.to(data.cellName).emit('cell-timer-update', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });
