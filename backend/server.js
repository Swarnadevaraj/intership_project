// Load environment variables from .env
require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
let mongodFallback;
let serverStarted = false;
const net = require('net');

const isPortFree = (port) => new Promise((resolve) => {
  const tester = net.createServer()
  tester.once('error', () => resolve(false))
  tester.once('listening', () => tester.close(() => resolve(true)))
  tester.listen(port)
})

// Connect to MongoDB using the env variable then start the server
const start = async () => {
  try {
    // Build prioritized list of URIs to try
    const attempts = [];
    if (process.env.MONGO_URI) attempts.push(process.env.MONGO_URI);
    // always try localhost as a second option
    attempts.push('mongodb://127.0.0.1:27017/tasksdb');

    let connected = false;
    let lastError = null;

    for (const uri of attempts) {
      try {
        console.log('Attempting MongoDB connection to', uri);
        await mongoose.connect(uri);
        console.log('✅ Connected to MongoDB at', uri);
        connected = true;
        break;
      } catch (err) {
        console.error('Connection to', uri, 'failed:', err.message || err);
        lastError = err;
      }
    }

    // If not connected yet, optionally fall back to in-memory server
    if (!connected) {
      if (process.env.FALLBACK_TO_MEMORY === 'true') {
        console.log('⚠️  Falling back to in-memory MongoDB (mongodb-memory-server)');
        const { MongoMemoryServer } = require('mongodb-memory-server');
        mongodFallback = await MongoMemoryServer.create();
        const uri = mongodFallback.getUri();
        await mongoose.connect(uri);
        console.log('✅ Connected to in-memory MongoDB');
        connected = true;
      }
    }

    if (!connected) {
      throw lastError || new Error('Unable to connect to any MongoDB instance');
    }

    const PORT = process.env.PORT || 5000;
    if (!serverStarted) {
      const free = await isPortFree(PORT)
      if (!free) {
        console.error(`Port ${PORT} is already in use. Kill the process using that port or change PORT.`)
        return
      }
      const server = app.listen(PORT, () => {
        serverStarted = true;
        console.log(`🚀 Server running on port ${PORT}`);
      })
      server.on('error', (err) => {
        console.error('Server error:', err)
      })
    } else {
      console.log('Server already started; skipping listen.');
    }
  } catch (err) {
    console.error('❌ Failed to connect to DB:', err.message || err);
    console.log('Will retry connection in 5 seconds...');
    setTimeout(start, 5000);
  }
};

start();
