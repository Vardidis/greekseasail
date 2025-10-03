/**
 * Security Middleware
 * Single Responsibility: Handles security-related middleware functions
 * Security: Implements multiple security layers
 */

/**
 * Sanitize input data to prevent XSS attacks
 * @param {any} data - Data to sanitize
 * @returns {any} Sanitized data
 */
export const sanitizeInput = (data) => {
  if (typeof data === 'string') {
    return data
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#x27;')
      .replace(/\//g, '&#x2F;');
  }
  
  if (Array.isArray(data)) {
    return data.map(item => sanitizeInput(item));
  }
  
  if (data && typeof data === 'object') {
    const sanitized = {};
    for (const [key, value] of Object.entries(data)) {
      sanitized[key] = sanitizeInput(value);
    }
    return sanitized;
  }
  
  return data;
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid email
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate phone number format (Greek format)
 * @param {string} phone - Phone number to validate
 * @returns {boolean} Is valid phone number
 */
export const validatePhone = (phone) => {
  const phoneRegex = /^(\+30|0)?[2-9][0-9]{8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} Validation result with score and requirements
 */
export const validatePassword = (password) => {
  const requirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumbers: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };
  
  const score = Object.values(requirements).filter(Boolean).length;
  const strength = score < 3 ? 'weak' : score < 5 ? 'medium' : 'strong';
  
  return {
    isValid: score >= 4,
    strength,
    score,
    requirements,
  };
};

/**
 * Generate secure random token
 * @param {number} length - Token length
 * @returns {string} Random token
 */
export const generateSecureToken = (length = 32) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  
  if (typeof window !== 'undefined' && window.crypto) {
    const array = new Uint8Array(length);
    window.crypto.getRandomValues(array);
    for (let i = 0; i < length; i++) {
      result += chars[array[i] % chars.length];
    }
  } else {
    // Fallback for server-side or older browsers
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
  }
  
  return result;
};

/**
 * Rate limiting utility
 */
export class RateLimiter {
  constructor(maxRequests = 100, windowMs = 15 * 60 * 1000) { // 15 minutes
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
    this.requests = new Map();
  }

  /**
   * Check if request is allowed
   * @param {string} identifier - Request identifier (IP, user ID, etc.)
   * @returns {object} Rate limit status
   */
  isAllowed(identifier) {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    // Clean old entries
    if (this.requests.has(identifier)) {
      const requests = this.requests.get(identifier).filter(time => time > windowStart);
      this.requests.set(identifier, requests);
    } else {
      this.requests.set(identifier, []);
    }
    
    const currentRequests = this.requests.get(identifier);
    const isAllowed = currentRequests.length < this.maxRequests;
    
    if (isAllowed) {
      currentRequests.push(now);
    }
    
    return {
      allowed: isAllowed,
      remaining: Math.max(0, this.maxRequests - currentRequests.length),
      resetTime: windowStart + this.windowMs,
    };
  }
}

/**
 * CSRF token management
 */
export class CSRFManager {
  constructor() {
    this.tokens = new Map();
    this.tokenExpiry = 60 * 60 * 1000; // 1 hour
  }

  /**
   * Generate CSRF token
   * @param {string} sessionId - Session identifier
   * @returns {string} CSRF token
   */
  generateToken(sessionId) {
    const token = generateSecureToken(32);
    this.tokens.set(sessionId, {
      token,
      expiry: Date.now() + this.tokenExpiry,
    });
    return token;
  }

  /**
   * Validate CSRF token
   * @param {string} sessionId - Session identifier
   * @param {string} token - Token to validate
   * @returns {boolean} Is valid token
   */
  validateToken(sessionId, token) {
    const stored = this.tokens.get(sessionId);
    if (!stored || Date.now() > stored.expiry) {
      this.tokens.delete(sessionId);
      return false;
    }
    return stored.token === token;
  }

  /**
   * Clean expired tokens
   */
  cleanExpiredTokens() {
    const now = Date.now();
    for (const [sessionId, data] of this.tokens.entries()) {
      if (now > data.expiry) {
        this.tokens.delete(sessionId);
      }
    }
  }
}

// Global instances
export const rateLimiter = new RateLimiter();
export const csrfManager = new CSRFManager();

// Clean expired tokens every 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    csrfManager.cleanExpiredTokens();
  }, 5 * 60 * 1000);
}
