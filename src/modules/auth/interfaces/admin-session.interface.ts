export interface AdminPayload {
  sub: string;
  email: string;
  role: 'admin';
  iat: number;
  exp: number;
}

export interface AdminSession {
  email: string;
  role: 'admin';
  issuedAt: Date;
  expiresAt: Date;
}
