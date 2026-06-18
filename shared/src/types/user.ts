export interface User {
  _id: string;
  username: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserPublic {
  _id: string;
  username: string;
}

export interface AuthResponse {
  user: UserPublic;
  token: string;
}
