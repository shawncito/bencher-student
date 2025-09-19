const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

// Importar rutas
const authRoutes = require('./routes/auth');

// Importar middleware
const { authenticateStudent } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 7000;

// Configuración de CORS
const corsOptions = {
  origin: [
    'http://localhost:3002',
    'http://localhost:5000',
    'http://192.168.1.16:3002',
    'http://192.168.1.16:5000',
    'https://student.bencher.rlp.lat'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};

// Middleware global
app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Configurar morgan para logging
const accessLogStream = fs.createWriteStream(
  path.join(__dirname, '..', 'student-api.log'),
  { flags: 'a' }
);
app.use(morgan('combined', { stream: accessLogStream }));
app.use(morgan('dev'));

// Rutas públicas
app.use('/api/auth', authRoutes);

// Ruta de health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'bencher-student-api'
  });
});

// Rutas protegidas para estudiantes
app.get('/api/protected', authenticateStudent, (req, res) => {
  res.json({ 
    message: 'Student access granted',
    student: req.user.email,
    full_name: req.user.user_metadata?.full_name
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Manejo de rutas no encontradas
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Route not found',
    path: req.originalUrl 
  });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎓 Bencher Student API server running on port ${PORT}`);
  console.log(`📡 Health check: http://0.0.0.0:${PORT}/health`);
  console.log(`🔐 Auth endpoints: http://0.0.0.0:${PORT}/api/auth`);
  console.log(`👩‍🎓 Student system ready!`);
});

module.exports = app;
