export interface User {
  id: string;
  email: string;
  name: string;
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

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: User;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  dob: string;
  password: string;
}
