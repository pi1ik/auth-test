import { useMutation } from "@tanstack/react-query";
import { useApiError } from "./useApiError";

import type {
  LoginData,
  LoginResponse,
  OtpData,
  OtpResponse,
} from "../types/types";

export function useLogin() {
  const { handleError } = useApiError();

  return useMutation<LoginResponse, Error, LoginData>({
    mutationFn: async (data) => {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw { status: res.status, message: err.message || "Login failed" };
      }

      return res.json();
    },
    onError: (error) => {
      handleError(error);
    },
  });
}

export function useVerifyOtp() {
  const { handleError } = useApiError();

  return useMutation<OtpResponse, Error, OtpData>({
    mutationFn: async (data) => {
      const res = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json();
        throw {
          status: res.status,
          message: err.message || "OTP verification failed",
        };
      }

      return res.json();
    },
    onError: (error) => {
      handleError(error);
    },
  });
}
