import type { RegisterFormData } from "../schemas/registerSchema";
import type { RegisterRequest, UserResponse } from "../types/auth";
import { api } from "./api";

export async function registerUser(
  formData: RegisterFormData,
): Promise<UserResponse> {
  const requestData: RegisterRequest = {
    name: formData.name.trim(),
    email: formData.email.trim().toLowerCase(),
    password: formData.password,
    password_confirmation: formData.passwordConfirmation,
    terms_accepted: formData.termsAccepted,
  };

  const response = await api.post<UserResponse>(
    "/api/v1/auth/register",
    requestData,
  );

  return response.data;
}