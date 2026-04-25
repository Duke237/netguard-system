// LOGGER UTILITY

const LOG_LEVELS = {
  DEBUG: 'DEBUG',
  INFO: 'INFO',
  WARN: 'WARN',
  ERROR: 'ERROR'
}

const getTimestamp = () => new Date().toISOString()

export const logger = {
  debug: (message, data = {}) => {
    console.log(`[${getTimestamp()}] [${LOG_LEVELS.DEBUG}] ${message}`, data)
  },

  info: (message, data = {}) => {
    console.log(`[${getTimestamp()}] [${LOG_LEVELS.INFO}] ${message}`, data)
  },

  warn: (message, data = {}) => {
    console.warn(`[${getTimestamp()}] [${LOG_LEVELS.WARN}] ${message}`, data)
  },

  error: (message, error = {}) => {
    console.error(`[${getTimestamp()}] [${LOG_LEVELS.ERROR}] ${message}`, error)
  }
}

export default logger
