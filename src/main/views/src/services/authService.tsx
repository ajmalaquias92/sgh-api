const URL = "http://localhost:8080/auth";
const TOKEN_KEY = "sgh_token";
const USER_KEY = "sgh_user";

export interface UserResponse {
  id: string;
  username: string;
  roles: string[];
}

export interface LoginResponse {
  accessToken: string;
  expiresInMs: number;
  user: UserResponse;
}

export interface AuthUser {
  id?: string;
  name: string;
  username: string;
  email: string;
}

export function getUser(): AuthUser | null {
  const raw =
    localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export async function loginRequest(
  username: string,
  password: string,
  remember: boolean,
): Promise<LoginResponse> {
  const response = await fetch(`${URL}/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    const err = new Error(data.message || "Credenciais inválidas") as Error & {
      field?: string;
    };

    err.field = data.field;
    throw err;
  }

  const data: LoginResponse = await response.json();
  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, data.accessToken);
  storage.setItem(USER_KEY, JSON.stringify(data.user));

  return data;
}

export async function logoutRequest(): Promise<void> {
  const token =
    localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);

  await fetch(`${URL}/logout`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    credentials: "include",
  }).catch(() => {});

  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): UserResponse | null {
  const raw =
    localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as UserResponse) : null;
}
