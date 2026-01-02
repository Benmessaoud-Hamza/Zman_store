import { UserDTO } from "@/types/user.type";
import { reactApi } from "./request";
import { useState, useCallback } from "react";

export const useUserApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getUserByProductId = useCallback(
    async (productId: string): Promise<UserDTO> => {
      setLoading(true);
      setError(null);

      try {
        const response = await reactApi.get<UserDTO>(
          `/products/${productId}/user`
        );
        return response;
      } catch (err: any) {
        setError(err.response?.data || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    []
  );

  return { getUserByProductId, loading, error };
};
