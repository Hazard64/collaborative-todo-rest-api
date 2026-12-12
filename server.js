require('dotenv').config();

const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.use('/api/tasks', taskRoutes);
app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
app.use(errorHandler);

async function start() {
  try {
    await connectDB();
    const port = Number(process.env.PORT) || 3000;
    const server = app.listen(port, () => console.log(`API listening on port ${port}.`));

    const shutdown = (signal) => {
      console.log(`${signal} received; shutting down.`);
      server.close(async () => {
        await require('mongoose').connection.close();
        process.exit(0);
      });
    };
    process.once('SIGINT', () => shutdown('SIGINT'));
    process.once('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('Unable to start the API:', error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) start();

module.exports = app;
