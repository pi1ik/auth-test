import { http, HttpResponse } from "msw";
import { setupWorker } from "msw/browser";
import type { LoginData, OtpData } from "../types/types";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const handlers = [
  http.post("/api/login", async ({ request }) => {
    await delay(1500);
    try {
      const body = (await request.json()) as LoginData;
      const { email, password } = body;

      if (email === "info@mail.com" && password === "123456") {
        return HttpResponse.json({ success: true, token: "mock-token" });
      }

      if (email === "blocked@mail.com") {
        return HttpResponse.json(
          { success: false, message: "Account locked" },
          { status: 423 }
        );
      }

      if (email === "notverified@mail.com") {
        return HttpResponse.json(
          { success: false, message: "Account not verified, check your email" },
          { status: 403 }
        );
      }

      if (email === "toomany@mail.com") {
        return HttpResponse.json(
          { success: false, message: "Too many attempts, try again later" },
          { status: 429 }
        );
      }

      if (email === "server@mail.com") {
        return HttpResponse.json(
          { success: false, message: "Internal server error" },
          { status: 500 }
        );
      }

      if (email === "unavailable@mail.com") {
        return HttpResponse.json(
          { success: false, message: "Service unavailable" },
          { status: 503 }
        );
      }

      if (email === "timeout@mail.com") {
        await delay(6000);
        return HttpResponse.json(
          { success: false, message: "Request timeout" },
          { status: 408 }
        );
      }

      return HttpResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    } catch (err) {
      return HttpResponse.json(
        { success: false, message: "Network error" },
        { status: 520 }
      );
    }
  }),

  http.post("/api/verify-otp", async ({ request }) => {
    await delay(1500);
    try {
      const body = (await request.json()) as OtpData;
      const { otp } = body;

      if (otp === "123456") {
        return HttpResponse.json({ success: true, token: "mock-token" });
      }

      if (otp === "000000") {
        return HttpResponse.json(
          { success: false, message: "Invalid code" },
          { status: 400 }
        );
      }

      if (otp === "111111") {
        return HttpResponse.json(
          { success: false, message: "Code expired" },
          { status: 410 }
        );
      }

      if (otp === "222222") {
        return HttpResponse.json(
          { success: false, message: "Code already used" },
          { status: 409 }
        );
      }

      if (otp === "333333") {
        return HttpResponse.json(
          { success: false, message: "Too many attempts" },
          { status: 429 }
        );
      }

      if (otp === "444444") {
        return HttpResponse.json(
          { success: false, message: "Account locked" },
          { status: 423 }
        );
      }

      if (otp === "555555") {
        return HttpResponse.json(
          { success: false, message: "Internal server error" },
          { status: 500 }
        );
      }

      if (otp === "666666") {
        return HttpResponse.json(
          { success: false, message: "Service unavailable" },
          { status: 503 }
        );
      }

      if (otp === "777777") {
        await delay(6000);
        return HttpResponse.json(
          { success: false, message: "Request timeout" },
          { status: 408 }
        );
      }

      return HttpResponse.json(
        { success: false, message: "Invalid code" },
        { status: 400 }
      );
    } catch (err) {
      return HttpResponse.json(
        { success: false, message: "Network error" },
        { status: 520 }
      );
    }
  }),
];

export const worker = setupWorker(...handlers);
