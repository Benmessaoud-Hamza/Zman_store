import { UserDTO } from "@/types/user.type";
import { jwtDecode } from "jwt-decode";

export function tokenToUser(token: string) {
  if (!token) return null;

  try {
    const decoded = jwtDecode<UserDTO & { sub: string }>(token);
    return {
      id: decoded.sub,
      email: decoded.email,
      fullname: decoded.fullname,
      role: decoded.role,
      phone: decoded.phone,
    };
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
}
