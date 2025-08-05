// Input sanitization and validation utilities
import DOMPurify from 'dompurify';

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  // Only trim leading and trailing spaces, preserve internal spaces
  const trimmed = input.replace(/^\s+|\s+$/g, '');
  return DOMPurify.sanitize(trimmed);
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  // Allow optional country code, spaces, and common separators
  const phoneRegex = /^[\d\s()+.-]{10,}$/;
  return !phone || phoneRegex.test(phone); // Optional field
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const encodeOutput = (text) => {
  if (typeof text !== 'string') return text;
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};
