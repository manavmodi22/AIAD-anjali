// Import env loader FIRST - this must happen before any other imports
import './loadEnv';

import express from 'express';
import cors from 'cors';
import uploadRoutes from './routes/upload';
import chatRoutes from './routes/chat';
import supportRoutes from './routes/support';
import errorHandler from './middleware/errorHandler';
import { cleanupOldSessions } from './utils/sessionManager';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  allowedHeaders: ['Content-Type', 'X-Session-Id'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/upload', uploadRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/support', supportRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Debug endpoint to check API key (remove in production)
app.get('/api/debug/config', (req, res) => {
  const { config } = require('./config/config');
  res.json({
    hasApiKey: !!config.openai.apiKey,
    apiKeyLength: config.openai.apiKey ? config.openai.apiKey.length : 0,
    apiKeyPrefix: config.openai.apiKey ? config.openai.apiKey.substring(0, 7) : 'N/A',
    model: config.openai.model
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  
  // Clean up old sessions every 30 minutes
  setInterval(() => {
    cleanupOldSessions(60); // Remove sessions inactive for 60 minutes
  }, 30 * 60 * 1000); // Run every 30 minutes
});

