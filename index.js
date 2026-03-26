require('dotenv').config();

const express = require('express');
const http = require('http');
const cors = require('cors');

const { redisClient } = require('./utils/redisClient');
const { connectDB } = require('./utils/db');

const authRoutes = require('./routes/authRoutes');
const passengerRoutes = require('./routes/passengerRoutes');

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 3000;

/**
 * -----------------------
 * Middleware
 * -----------------------
 */
app.use(cors());
app.use(express.json());

/**
 * -----------------------
 * Routes
 * -----------------------
 */
app.use('/api/auth', authRoutes);
app.use('api/passenger', passengerRoutes);

/**
 * -----------------------
 * 404 Handler
 * -----------------------
 */
app.use((req, res) => {
    res.status(404).json({
        error: `Route ${req.originalUrl} not found`
    });
});

/**
 * -----------------------
 * Global Error Handler
 * -----------------------
 */
app.use((err, req, res, next) => {
    console.error('Error:', err);

    const status =
        err.status ??
        (err.code === 'AUTH_INVALID_CREDENTIALS' ? 401 : 500);

    res.status(status).json({
        error: err.message || 'Internal Server Error'
    });
});

/**
 * -----------------------
 * Graceful Shutdown
 * -----------------------
 */
async function shutdown() {
    console.log('Shutting down server...');

    try {
        if (redisClient) {
            await redisClient.quit();
            console.log('Redis disconnected');
        }
    } catch (err) {
        console.error('Error closing Redis:', err);
    }

    process.exit(0);
}

// process.on('SIGINT', shutdown);
// process.on('SIGTERM', shutdown);

/**
 * -----------------------
 * Start Server
 * -----------------------
 */
async function start() {
    try {
        await connectDB();

        if (redisClient) {
            await redisClient.connect();
            console.log('Redis connected');
        }

        server.listen(PORT, () => {
            console.log(`Server listening on port ${PORT}`);
        });

    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

start();