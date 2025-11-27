import express from 'express';
import 'express-async-errors';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});
app.use('/api/', limiter);

// Request ID
app.use((req, res, next) => {
  req.id = uuidv4();
  res.setHeader('X-Request-ID', req.id);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Crossover API Gateway',
    timestamp: new Date().toISOString()
  });
});

// Service status
app.get('/api/status', (req, res) => {
  res.json({
    status: 'operational',
    message: 'Justice League Assembled!',
    services: {
      apiGateway: 'running 🌐',
      batmanIdentity: process.env.BATMAN_IDENTITY_URL + ' 🦇',
      supermanMarketplace: process.env.SUPERMAN_MARKETPLACE_URL + ' 🦸',
      flashOrders: process.env.FLASH_ORDERS_URL + ' ⚡',
      wonderWomanPayments: process.env.WONDER_WOMAN_PAYMENTS_URL + ' 👩‍⚖️',
      aquamanAlerts: process.env.AQUAMAN_ALERTS_URL + ' 🧜'
    }
  });
});

// Welcome
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to Crossover - Justice League Edition',
    version: '1.0.0',
    heroes: {
      gateway: 'API Gateway',
      batman: 'Batman Identity (8001)',
      superman: 'Superman Marketplace (8002)',
      flash: 'Flash Orders (8003)',
      wonderWoman: 'Wonder Woman Payments (8004)',
      aquaman: 'Aquaman Alerts (8005)'
    }
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`🦸 Crossover API Gateway running on port ${PORT}`);
  console.log(`🦇 Batman Identity ready at port 8001`);
  console.log(`🦸 Superman Marketplace ready at port 8002`);
  console.log(`⚡ Flash Orders ready at port 8003`);
  console.log(`👩‍⚖️ Wonder Woman Payments ready at port 8004`);
  console.log(`🧜 Aquaman Alerts ready at port 8005`);
});

export default app;
