export interface LoginRequest {
  username: string;
  password: string;
}

export interface UserSession {
  username: string;
  name: string;
  role: string;
}

export interface AuthResponse {
  token: string;
  user: UserSession;
}
