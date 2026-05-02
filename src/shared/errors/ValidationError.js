import { AppError } from './AppError.js';

export class ValidationError extends AppError {
  constructor(message = 'Validation error', details = null) {
    super(message, 400, details);
  }
}