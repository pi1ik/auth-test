import React, { useEffect } from "react";
import { Button, Form, Input, Typography } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import type { FirstAuthStepProps, LoginData } from "../../types/types";

const { Title } = Typography;

export const FirstAuthStep: React.FC<FirstAuthStepProps> = ({
  loginData,
  onFinish,
  isLoading,
}) => {
  const [loginForm] = Form.useForm<LoginData>();
  const email = Form.useWatch("email", loginForm);
  const password = Form.useWatch("password", loginForm);

  useEffect(() => {
    if (loginData) {
      loginForm.setFieldsValue(loginData);
    }
  }, [loginData, loginForm]);

  return (
    <>
      <Title
        level={3}
        style={{ margin: 0, marginBottom: 4, textAlign: "center" }}
      >
        Sign in to your account to continue
      </Title>
      <Form
        form={loginForm}
        name="login"
        size="large"
        initialValues={
          loginData ?? { email: "info@mail.com", password: "123456" }
        }
        style={{ width: "100%", marginTop: 20 }}
        scrollToFirstError={{ behavior: "instant", block: "end", focus: true }}
        onFinish={onFinish}
      >
        <Form.Item
          name="email"
          rules={[
            { type: "email", message: "Please input a valid E-mail" },
            { required: true, message: "Please input your E-mail" },
          ]}
          validateDebounce={5000}
        >
          <Input
            prefix={<UserOutlined style={{ color: "rgba(0, 0, 0, 0.45)" }} />}
            placeholder="Email"
          />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[
            { required: true, message: "Please input your password" },
            {
              min: 3,
              message: "Your password must contain at least 3 characters",
            },
          ]}
          validateDebounce={3000}
        >
          <Input
            prefix={<LockOutlined style={{ color: "rgba(0, 0, 0, 0.45)" }} />}
            type="password"
            placeholder="Password"
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            block
            htmlType="submit"
            disabled={!email || !password || isLoading}
          >
            {isLoading ? "Logging in..." : "Log in"}
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};
