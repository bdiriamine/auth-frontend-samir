export interface User {
  id: number;
  name: string;
  email: string;
  phone_number: string;
  address: string;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}