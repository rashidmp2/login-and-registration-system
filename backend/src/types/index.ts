export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  dob: string;
  createdAt: string;
}

export interface UserData {
  id: string;
  name: string;
  email: string;
  dob: string;
  role: string;
  status: string;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  dob: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: {
    id: string;
    email: string;
    name: string;
  };
}
