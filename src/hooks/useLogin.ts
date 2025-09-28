import { useMutation } from "@tanstack/react-query";
import { useApiError } from "./useApiError";
import type { AuthData, AuthResponse } from "../types/types";

export function useLogin() {
  const { handleError } = useApiError();

  return useMutation<AuthResponse, Error, AuthData>({
    mutationFn: async (data) => {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw {
          status: res.status,
          message: err.message || "Authentication failed",
        };
      }

      return res.json();
    },
    onError: (error) => {
      handleError(error);
    },
  });
}
