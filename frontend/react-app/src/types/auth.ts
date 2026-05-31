export interface DecodedToken {
  name?: string;
  role?: string;
  UserId?: string;
  exp?: number;
  iat?: number;
}

export interface AuthUser {
  username: string;
  role?: string;
  userId?: string;
}
