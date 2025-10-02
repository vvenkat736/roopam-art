
// A simple event emitter for Firebase errors.
// This is used to decouple the error handling logic from the components.
// In a larger app, you might use a more robust state management solution.
import { EventEmitter } from 'events';
import type { FirestorePermissionError } from './errors';

// Define the types for the events
interface ErrorEvents {
  'permission-error': (error: FirestorePermissionError) => void;
}

class ErrorEmitter extends EventEmitter {
  emit<T extends keyof ErrorEvents>(event: T, ...args: Parameters<ErrorEvents[T]>): boolean {
    return super.emit(event, ...args);
  }

  on<T extends keyof ErrorEvents>(event: T, listener: ErrorEvents[T]): this {
    return super.on(event, listener);
  }

  off<T extends keyof ErrorEvents>(event: T, listener: ErrorEvents[T]): this {
    return super.off(event, listener);
  }
}

export const errorEmitter = new ErrorEmitter();
