export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  terms_accepted: boolean;
}

export interface UserResponse {
  id: string;
  name: string;
  email: string;
  profile_completed: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ApiErrorResponse {
  detail: string;
}