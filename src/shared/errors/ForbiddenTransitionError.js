import { AppError } from './AppError.js';

export class ForbiddenTransitionError extends AppError {
  constructor(fromStatus, toStatus) {
    super(
      `Forbidden status transition from ${fromStatus} to ${toStatus}`,
      409,
      { fromStatus, toStatus }
    );
  }
}