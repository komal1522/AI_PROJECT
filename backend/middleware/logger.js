// Production logging middleware

export const requestLogger = (req, res, next) => {
  const start = Date.now()
  
  res.on('finish', () => {
    const duration = Date.now() - start
    const logData = {
      method: req.method,
      url: req.url,
      status: res.statusCode,
      duration: `${duration}ms`,
      ip: req.ip || req.connection.remoteAddress,
      timestamp: new Date().toISOString()
    }
    
    // Log to console in production (can be replaced with proper logging service)
    console.log(`[${logData.timestamp}] ${logData.method} ${logData.url} ${logData.status} - ${logData.duration}`)
  })
  
  next()
}

export const errorLogger = (err, req) => {
  const errorLog = {
    error: err.message,
    stack: err.stack,
    method: req.method,
    url: req.url,
    ip: req.ip || req.connection.remoteAddress,
    timestamp: new Date().toISOString()
  }
  
  // Log to console in production (can be replaced with proper logging service)
  console.error(`[ERROR] [${errorLog.timestamp}] ${errorLog.method} ${errorLog.url} - ${errorLog.error}`)
  
  // In production, you might want to send this to:
  // - Sentry
  // - Loggly
  // - CloudWatch
  // - etc.
}

