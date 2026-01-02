import { LoginDTO, RegisterDTO, UserDTO } from "@/types/user.type";
import { useState, useCallback } from "react";
import { reactApi } from "./request";
import { useAppContext } from "@/context/AppContext";
import { tokenToUser } from "@/utils/token.utils";

export const useAuthApi = () => {
  const { setUser } = useAppContext();
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Enregistrement d'un utilisateur
   */
  const register = useCallback(async (dto: RegisterDTO) => {
    setLoading(true);
    setError(null);
    try {
      const data = await reactApi.post<{ token: string }>(
        `/auth/register`,
        dto
      );

      console.log("register token", data);

      if (data.token) {
        localStorage.setItem("userToken", data.token);
        const user = getUser();
        if (user) {
          setUser(user);
        }
      }
    } catch (err: any) {
      setError(err.response?.data || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Connexion
   */
  const login = useCallback(async (dto: LoginDTO) => {
    setLoading(true);
    setError(null);
    try {
      const data = await reactApi.post<{ token: string }>(`/auth/login`, dto);
      console.log("token", data);

      if (data.token) {
        localStorage.setItem("userToken", data.token);
        const user = getUser();
        if (user) {
          setUser(user);
        }
      }
    } catch (err: any) {
      setError(err.response?.data || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Déconnexion
   */
  const logout = useCallback(() => {
    localStorage.removeItem("userToken");
    setUser(null);
  }, []);

  /**
   * Récupère le token courant
   */
  const getToken = useCallback(() => {
    return localStorage.getItem("userToken");
  }, []);

  /**
   * Vérifie si l'utilisateur est connecté
   */
  const isAuthenticated = useCallback(() => {
    return !!localStorage.getItem("userToken");
  }, []);

  /**
   * Récupère les informations de l'utilisateur depuis le token
   */
  const getUser = useCallback<UserDTO | null>(() => {
    const token = getToken();
    if (!token) return null;
    return tokenToUser(token);
  }, [getToken]);

  return {
    loading,
    error,
    register,
    login,
    logout,
    getToken,
    isAuthenticated,
  };
};
