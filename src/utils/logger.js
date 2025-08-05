// Logging utility for monitoring form submissions and errors
const logLevels = {
  INFO: 'INFO',
  WARNING: 'WARNING',
  ERROR: 'ERROR'
};

const log = (level, message, data = {}) => {
  const timestamp = new Date().toISOString();
  const logEntry = {
    timestamp,
    level,
    message,
    data: sanitizeLogData(data)
  };

  // In development, log to console
  if (process.env.NODE_ENV === 'development') {
    console.log(JSON.stringify(logEntry, null, 2));
  }

  // In production, you would send this to your logging service
  // Example: await sendToLoggingService(logEntry);
};

// Remove sensitive data before logging
const sanitizeLogData = (data) => {
  const sanitized = { ...data };
  const sensitiveFields = ['email', 'phone', 'name'];
  
  sensitiveFields.forEach(field => {
    if (sanitized[field]) {
      sanitized[field] = '[REDACTED]';
    }
  });

  return sanitized;
};

export const logger = {
  info: (message, data) => log(logLevels.INFO, message, data),
  warning: (message, data) => log(logLevels.WARNING, message, data),
  error: (message, data) => log(logLevels.ERROR, message, data)
};
