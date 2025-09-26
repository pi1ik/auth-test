import React from "react";
import { Typography, Button, Form } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { InputOTP } from "antd-input-otp";
import type { OtpData, SecondAuthStepProps } from "../../types/types";

const { Title, Text } = Typography;

export const SecondAuthStep: React.FC<SecondAuthStepProps> = ({
  onSubmit,
  onBack,
  error,
  loading = false,
  onResetError,
}) => {
  const [otpForm] = Form.useForm<OtpData>();
  const otp = Form.useWatch("otp", otpForm);
  const [timeLeft, setTimeLeft] = React.useState<number>(45);
  const [expired, setExpired] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (timeLeft <= 0) {
      setExpired(true);
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft]);

  const isOtpComplete =
    Array.isArray(otp) &&
    otp.length === 6 &&
    otp.every((v) => v && v.trim() !== "");

  React.useEffect(() => {
    if (otp && error) {
      onResetError?.();
    }
  }, [otp]);

  return (
    <>
      <Button
        type="text"
        style={{ width: 40, position: "absolute", left: 32 }}
        icon={
          <ArrowLeftOutlined
            style={{ color: "rgba(0, 0, 0, 0.88)", fontSize: 13 }}
          />
        }
        onClick={onBack}
      />
      <Title
        level={3}
        style={{ margin: 0, marginBottom: 4, textAlign: "center" }}
      >
        Two-Factor Authentication
      </Title>
      <Text
        style={{
          textAlign: "center",
          fontSize: 16,
          lineHeight: "24px",
          marginBottom: 24,
        }}
      >
        Enter the 6-digit code from the Google <br /> Authenticator app
      </Text>
      <Form
        form={otpForm}
        name="oneTimePassword"
        size="large"
        onFinish={onSubmit}
      >
        <Form.Item
          name="otp"
          validateStatus={error ? "error" : ""}
          style={{ marginBottom: 0 }}
          help={
            error ? (
              <span
                style={{
                  fontSize: 14,
                  color: "#ff4d4f",
                  display: "block",
                  marginTop: 6,
                }}
              >
                {error}
              </span>
            ) : null
          }
        >
          <InputOTP
            isPreserveFocus={true}
            length={6}
            wrapperStyle={{
              gap: 12,
              justifyContent: "space-between",
              maxWidth: "unset",
            }}
            inputType="numeric"
            inputStyle={{
              height: 60,
              width: 53,
              maxWidth: "unset",
            }}
          />
        </Form.Item>
        <Form.Item style={{ marginTop: 16 }}>
          {!expired ? (
            isOtpComplete ? (
              <Button
                type="primary"
                block
                htmlType="submit"
                disabled={!isOtpComplete || loading || !!error}
              >
                {loading ? "Verifying..." : "Continue"}
              </Button>
            ) : (
              <Text
                type="secondary"
                style={{ display: "block", textAlign: "center" }}
              >
                Get a new code in {timeLeft}
              </Text>
            )
          ) : (
            <Button
              type="primary"
              block
              onClick={() => {
                setTimeLeft(45);
                setExpired(false);
                otpForm.resetFields();
                onResetError?.();
              }}
            >
              Get new
            </Button>
          )}
        </Form.Item>
      </Form>
    </>
  );
};
