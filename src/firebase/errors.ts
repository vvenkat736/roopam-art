
/**
 * @fileoverview This file defines custom error types for Firebase operations.
 * This is useful for providing more context to the user when an error occurs,
 * especially in the context of Firebase security rules.
 */

// This is the context that will be passed to the security rules engine.
// It is used to simulate a request and see if it would be allowed.
export type SecurityRuleContext = {
  path: string;
  // The operation being performed.
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  // The data being written. Only applicable for write operations.
  requestResourceData?: any;
};

// A custom error class for Firestore permission errors.
// This is thrown when a user does not have permission to perform an action.
// It contains the context of the request, which can be used to debug security rules.
export class FirestorePermissionError extends Error {
  public context: SecurityRuleContext;

  constructor(context: SecurityRuleContext) {
    const message = `FirestoreError: Missing or insufficient permissions: The following request was denied by Firestore Security Rules:\n${JSON.stringify(
      {
        path: context.path,
        operation: context.operation,
        // We only include the data if it's a write operation.
        ...(context.requestResourceData && { resource: { data: context.requestResourceData } }),
      },
      null,
      2
    )}`;
    super(message);
    this.name = 'FirestorePermissionError';
    this.context = context;

    // This is to make the error visible in the Next.js error overlay.
    // The default Error class doesn't have a digest property.
    (this as any).digest = `FIRESTORE_PERMISSION_ERROR: ${context.path}`;
  }
}
