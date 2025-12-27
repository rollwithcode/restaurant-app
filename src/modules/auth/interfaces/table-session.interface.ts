export interface TableSessionPayload {
  table_number: number;
  session_id: string;
  iat: number;
  exp: number;
}

export interface TableSession {
  tableNumber: number;
  sessionId: string;
  issuedAt: Date;
  expiresAt: Date;
}
