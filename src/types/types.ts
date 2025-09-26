export interface SecondAuthStepProps {
  onSubmit: (values: OtpData) => void;
  onBack: () => void;
  loading?: boolean;
  error?: string;
  onResetError?: () => void;
}

export interface FirstAuthStepProps {
  loginData: LoginData | null;
  onFinish: (values: LoginData) => void;
  isLoading: boolean;
}

export type LoginData = {
  email: string;
  password: string;
};

export type OtpData = {
  otp: string;
};

export type LoginResponse = {
  success: boolean;
  token: string;
};

export type OtpResponse = {
  success: boolean;
};

export type ApiError = {
  status?: number;
  message?: string;
};
