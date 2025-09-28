import React from "react";
import { Image, Flex } from "antd";
import { useLogin } from "../../hooks/useLogin";
import { FirstAuthStep } from "./FirstAuthStep";
import { SecondAuthStep } from "./SecondAuthStep";
import type { AuthData, LoginData } from "../../types/types";

enum AuthStep {
  Login = 0,
  OTP = 1,
}

export const Auth = () => {
  const [authStep, setAuthStep] = React.useState<AuthStep>(AuthStep.Login);
  const [loginData, setLoginData] = React.useState<LoginData | null>(null);

  const loginMutation = useLogin();

  const handleLogin = (data: AuthData) => {
    if (data.otp) {
      const otpValue = Array.isArray(data.otp) ? data.otp.join("") : data.otp;

      loginMutation.mutate(
        { otp: otpValue, email: data.email, password: data.password },
        {
          onSuccess: () => {
            console.log("OTP verified successfully");
          },
          onError: (error) => {
            console.error("OTP verification failed:", error);
          },
        }
      );
    } else {
      loginMutation.mutate(
        { email: data.email, password: data.password },
        {
          onSuccess: () => {
            setLoginData({ email: data.email, password: data.password });
            setAuthStep(AuthStep.OTP);
          },
          onError: (error) => {
            console.error("Login failed:", error);
          },
        }
      );
    }
  };

  return (
    <Flex
      vertical
      align="center"
      style={{
        width: 440,
        boxSizing: "border-box",
        padding: 32,
        borderRadius: 6,
        backgroundColor: "#fff",
        position: "relative",
      }}
    >
      <Image
        style={{ marginTop: 20, marginBottom: 24 }}
        width={100}
        src="/logo_placeholder.svg"
        alt="logo"
        preview={false}
      />

      {authStep === AuthStep.Login ? (
        <FirstAuthStep
          loginData={loginData}
          onFinish={(values) => handleLogin(values)}
          isLoading={loginMutation.isPending}
        />
      ) : (
        <SecondAuthStep
          onSubmit={(values) => {
            if (loginData) {
              handleLogin({ ...loginData, otp: values.otp });
            }
          }}
          onBack={() => setAuthStep(AuthStep.Login)}
          loading={loginMutation.isPending}
          error={loginMutation.error ? loginMutation.error.message : undefined}
          onResetError={loginMutation.reset}
        />
      )}
    </Flex>
  );
};
