import { apiClient, request } from "./client";
import type { AuthSession, AuthUser } from "./session";

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
  role: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface TwoFactorPayload {
  username: string;
  totp_code: string;
}

export interface LoginSuccessResponse {
  access_token: string;
  token_type: string;
  user: AuthUser;
}

export interface LoginTwoFactorResponse {
  "2fa_required": true;
  message: string;
  username: string;
}

export type LoginResponse = LoginSuccessResponse | LoginTwoFactorResponse;

export interface EnableTwoFactorResponse {
  qr_code_url: string;
  qr_code_image_base64: string;
}

export const isTwoFactorRequired = (response: LoginResponse): response is LoginTwoFactorResponse =>
  "2fa_required" in response;

export const normalizeSession = (response: LoginSuccessResponse): AuthSession => ({
  accessToken: response.access_token,
  tokenType: response.token_type,
  user: response.user
});

export const registerUser = async (payload: RegisterPayload): Promise<string> => {
  const response = await request<{ message: string }>(
    apiClient.post("/auth/register", payload)
  );

  return response.message;
};

export const loginUser = async (payload: LoginPayload): Promise<LoginResponse> => {
  const body = new URLSearchParams({
    username: payload.username,
    password: payload.password
  });

  return request<LoginResponse>(
    apiClient.post("/auth/login", body, {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      }
    })
  );
};

export const verifyTwoFactor = async (payload: TwoFactorPayload): Promise<AuthSession> => {
  const response = await request<LoginSuccessResponse>(
    apiClient.post("/auth/login/2fa", payload)
  );

  return normalizeSession(response);
};

export const enableTwoFactor = async (): Promise<EnableTwoFactorResponse> =>
  request<EnableTwoFactorResponse>(apiClient.post("/auth/enable-2fa"));
