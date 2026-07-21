import { beforeEach, describe, expect, test, vi } from "vitest";

import { registerUser } from "./authService";
import { api } from "./api";

vi.mock("./api", () => ({
  api: {
    post: vi.fn(),
  },
}));

const mockedApiPost = vi.mocked(api.post);

describe("registerUser", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("formata os dados e envia a requisição de cadastro", async () => {
    const apiResponse = {
      id: "123e4567-e89b-12d3-a456-426614174000",
      name: "Sthefany Teste",
      email: "sthefany@example.com",
      profile_completed: false,
      is_active: true,
      created_at: "2026-07-21T12:00:00Z",
      updated_at: "2026-07-21T12:00:00Z",
    };

    mockedApiPost.mockResolvedValueOnce({
      data: apiResponse,
    });

    const result = await registerUser({
      name: "  Sthefany Teste  ",
      email: "  STHEFANY@EXAMPLE.COM  ",
      password: "Vitality123",
      passwordConfirmation: "Vitality123",
      termsAccepted: true,
    });

    expect(mockedApiPost).toHaveBeenCalledOnce();

    expect(mockedApiPost).toHaveBeenCalledWith(
      "/api/v1/auth/register",
      {
        name: "Sthefany Teste",
        email: "sthefany@example.com",
        password: "Vitality123",
        password_confirmation: "Vitality123",
        terms_accepted: true,
      },
    );

    expect(result).toEqual(apiResponse);
  });
});