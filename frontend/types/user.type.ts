export type Role = "admin" | "user";

export interface UserDTO {
  role: Role;
  fullname: string;
  email: string;
  phone: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface RegisterDTO {
  fullname: string;
  email: string;
  phone: string;
  password: string;
}
