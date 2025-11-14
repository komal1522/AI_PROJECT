import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import helmet from 'helmet'
import compression from 'compression'
import rateLimit from 'express-rate-limit'
import linkedinRoutes from './routes/linkedin.js'
import resumeRoutes from './routes/resume.js'
import candidateRoutes from './routes/candidates.js'
import chatRoutes from './routes/chat.js'
import authRoutes from './routes/auth.js'
import { errorLogger, requestLogger } from './middleware/logger.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const NODE_ENV = process.env.NODE_ENV || 'development'
const isProduction = NODE_ENV === 'production'

// Security middleware
app.use(helmet({
  contentSecurityPolicy: isProduction ? undefined : false,
  crossOriginEmbedderPolicy: false
}))

// Compression middleware
app.use(compression())

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: isProduction ? 100 : 1000, // Limit each IP to 100 requests per windowMs in production
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
})

app.use('/api/', limiter)

// CORS configuration
const corsOptions = {
  origin: isProduction 
    ? process.env.FRONTEND_URL?.split(',') || []
    : process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}

app.use(cors(corsOptions))

// Body parsing middleware with limits
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Request logging
if (isProduction) {
  app.use(requestLogger)
}

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Candidate Profiling API is running',
    timestamp: new Date().toISOString()
  })
})

// API Routes
app.use('/api/linkedin', linkedinRoutes)
app.use('/api/resume', resumeRoutes)
app.use('/api/candidates', candidateRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/auth', authRoutes)

// Error handling middleware
app.use((err, req, res, next) => {
  // Log error in production
  if (isProduction) {
    errorLogger(err, req)
  } else {
    console.error('Error:', err)
  }

  // Don't leak error details in production
  const errorResponse = {
    error: isProduction 
      ? 'An error occurred. Please try again later.'
      : err.message || 'Internal server error',
    ...(isProduction ? {} : { stack: err.stack })
  }

  res.status(err.status || 500).json(errorResponse)
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' })
})

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on port ${PORT}`)
  console.log(`📡 Environment: ${NODE_ENV}`)
  console.log(`✅ Health check: http://localhost:${PORT}/health`)
  if (isProduction) {
    console.log(`🔒 Production mode: Security features enabled`)
  }
})

export default app

