// server.js
require('dotenv').config({ path: './config.env' });
const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 3000;

let server; // will hold our http server instance

// UNHANDLED REJECTION
process.on('unhandledException', (err) => {
  console.log('⚓', err.name, err.message);
  process.exit(1);
});

// 1) Connect to MongoDB, THEN start server
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected');

    server = app.listen(port, () => {
      console.log(`🚀 App running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// 2) Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 SIGINT received. Shutting down gracefully...');

  if (server) {
    server.close(async () => {
      console.log('🛑 HTTP server closed');
      await mongoose.connection.close();
      console.log('🔌 MongoDB disconnected');
      process.exit(0);
    });
  } else {
    await mongoose.connection.close();
    process.exit(0);
  }
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 SIGTERM received. Shutting down gracefully...');

  if (server) {
    server.close(async () => {
      console.log('🛑 HTTP server closed');
      await mongoose.connection.close();
      console.log('🔌 MongoDB disconnected');
      process.exit(0);
    });
  }
});
// UNHANDLED REJECTION
process.on('unhandledRejection', (err) => {
  console.log('⚓', err.name, err.message);
  process.exit(1);
});

// require('dotenv').config({ path: './config.env' });
// const app = require('./app');

// const port = process.env.PORT || 3000;
// app.listen(port, () => {
//   console.log(`App running on port ${port}`);
// });
