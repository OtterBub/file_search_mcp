export class ToolError extends Error {
  constructor(
    public code: string,
    public message: string,
    public fix: string
  ) {
    super(message);
    this.name = 'ToolError';
  }

  toContent() {
    return `ErrorCode: ${this.code}\nMessage: ${this.message}\nFix: ${this.fix}`;
  }
}

export const ERROR_CODES = {
  InvalidDateTime: 'InvalidDateTime',
  InvalidRange: 'InvalidRange',
  PathTraversalDetected: 'PathTraversalDetected',
  RootNotAllowed: 'RootNotAllowed',
  SymlinkEscapeDetected: 'SymlinkEscapeDetected',
  InvalidCursor: 'InvalidCursor',
  InternalError: 'InternalError'
};
