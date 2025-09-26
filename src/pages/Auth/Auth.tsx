import React from "react";
import { Image, Flex } from "antd";
import { useLogin, useVerifyOtp } from "../../hooks/useLogin";
import { FirstAuthStep } from "./FirstAuthStep";
import { SecondAuthStep } from "./SecondAuthStep";
import type { LoginData, OtpData } from "../../types/types";

enum AuthStep {
  Login = 0,
  OTP = 1,
}

export const Auth = () => {
  const [authStep, setAuthStep] = React.useState<AuthStep>(AuthStep.Login);
  const [_otpData, setOtpData] = React.useState<OtpData | null>(null);
  const [loginData, setLoginData] = React.useState<LoginData | null>(null);
  const loginMutation = useLogin();
  const otpMutation = useVerifyOtp();

  const handleLogin = (values: LoginData) => {
    setLoginData(values);
    loginMutation.mutate(values, {
      onSuccess: () => setAuthStep(AuthStep.OTP),
      onError: (error) => console.error("Login failed:", error),
    });
  };

  const handleOtpVerify = (values: OtpData) => {
    setOtpData(values);
    const otpString = Array.isArray(values.otp)
      ? values.otp.join("")
      : values.otp;

    otpMutation.mutate(
      { otp: otpString },
      {
        onSuccess: () => {
          console.log("OTP verified successfully");
        },
        onError: (error) => {
          console.error("OTP verification failed:", error);
        },
      }
    );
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
          onFinish={handleLogin}
          isLoading={loginMutation.isPending}
        />
      ) : (
        <SecondAuthStep
          onSubmit={handleOtpVerify}
          onBack={() => setAuthStep(AuthStep.Login)}
          loading={otpMutation.isPending}
          error={otpMutation.error ? otpMutation.error.message : undefined}
          onResetError={otpMutation.reset}
        />
      )}
    </Flex>
  );
};
