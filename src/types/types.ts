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

export interface OtpData extends LoginData {
  otp: string[] | string;
}

export interface OptDataMock {
  email: string;
  password: string;
  otp: string;
}

export type AuthData = LoginData & Partial<OtpData>;

export interface AuthResponse {
  success: boolean;
  message?: string;
  token?: string;
}

export type ApiError = {
  status?: number;
  message?: string;
};
