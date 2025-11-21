export type SecurityRuleContext = {
  path: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  requestResourceData?: any;
};

export class FirestorePermissionError extends Error {
  public readonly context: SecurityRuleContext;

  constructor(context: SecurityRuleContext) {
    const message = `Firestore Permission Denied: The following request was denied by Firestore security rules:
    {
      "operation": "${context.operation}",
      "path": "${context.path}"
      ${
        context.requestResourceData
          ? `, "requestData": ${JSON.stringify(
              context.requestResourceData,
              null,
              2
            )}`
          : ''
      }
    }
    `;
    super(message);
    this.name = 'FirestorePermissionError';
    this.context = context;
    // This is to make the error overlay in Next.js more readable
    this.stack = '';
  }
}
