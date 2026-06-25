import { AppError } from './AppError';

/** Thrown when a stock adjustment would reduce inventory below zero. Maps to HTTP 400. */
export class InsufficientStockError extends AppError {
  constructor(message: string) {
    super('INSUFFICIENT_STOCK', message, 400);
  }
}
