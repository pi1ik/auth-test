import { App } from "antd";
import type { ApiError } from "../types/types";

export function useApiError() {
  const { message } = App.useApp();

  const handleError = (error: unknown) => {
    let msg = "Something went wrong";

    if (error instanceof Error) {
      msg = error.message;
    }

    const apiError = error as ApiError;
    switch (apiError.status) {
      case 400:
        msg = apiError.message || "Invalid request data";
        break;
      case 401:
        msg = "Unauthorized. Please log in again.";
        break;
      case 403:
        msg = "You don’t have permission to perform this action.";
        break;
      case 404:
        msg = "Resource not found.";
        break;
      case 429:
        msg = "Too many requests. Please wait.";
        break;
      case 500:
        msg = "Server error. Please try again later.";
        break;
      case 503:
        msg = "Service unavailable. Try again later.";
        break;
      default:
        break;
    }

    message.error(msg);

    return msg;
  };

  return { handleError };
}
