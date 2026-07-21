import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { registerUser } from "../../services/authService";
import { RegisterForm } from "./RegisterForm";

vi.mock("../../services/authService", () => ({
  registerUser: vi.fn(),
}));

const mockedRegisterUser = vi.mocked(registerUser);

describe("RegisterForm", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("exibe erros quando o formulário é enviado vazio", async () => {
    const user = userEvent.setup();

    render(<RegisterForm />);

    await user.click(
      screen.getByRole("button", { name: "Criar conta" }),
    );

    expect(
      await screen.findByText(
        "O nome deve ter pelo menos 2 caracteres.",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText("Informe um endereço de e-mail válido."),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "A senha deve ter pelo menos 8 caracteres.",
      ),
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Você precisa aceitar os termos de uso.",
      ),
    ).toBeInTheDocument();

    expect(mockedRegisterUser).not.toHaveBeenCalled();
  });
  test("envia os dados válidos e exibe a mensagem de sucesso", async () => {
  const user = userEvent.setup();

  mockedRegisterUser.mockResolvedValueOnce({
    id: "123e4567-e89b-12d3-a456-426614174000",
    name: "Sthefany Teste",
    email: "sthefany@example.com",
    profile_completed: false,
    is_active: true,
    created_at: "2026-07-20T19:00:00Z",
    updated_at: "2026-07-20T19:00:00Z",
  });

  render(<RegisterForm />);

  await user.type(
    screen.getByLabelText("Nome"),
    "Sthefany Teste",
  );

  await user.type(
    screen.getByLabelText("E-mail"),
    "sthefany@example.com",
  );

  await user.type(
    screen.getByLabelText("Senha"),
    "Vitality123",
  );

  await user.type(
    screen.getByLabelText("Confirmar senha"),
    "Vitality123",
  );

  await user.click(screen.getByRole("checkbox"));

  await user.click(
    screen.getByRole("button", { name: "Criar conta" }),
  );

  expect(await screen.findByRole("status")).toHaveTextContent(
    "Conta criada com sucesso. Bem-vinda, Sthefany Teste!",
  );

  expect(mockedRegisterUser).toHaveBeenCalledOnce();

  expect(mockedRegisterUser).toHaveBeenCalledWith({
    name: "Sthefany Teste",
    email: "sthefany@example.com",
    password: "Vitality123",
    passwordConfirmation: "Vitality123",
    termsAccepted: true,
  });
});
test("exibe o erro quando o e-mail já está cadastrado", async () => {
  const user = userEvent.setup();

  mockedRegisterUser.mockRejectedValueOnce({
    isAxiosError: true,
    response: {
      status: 409,
      data: {
        detail: "Já existe uma conta cadastrada com este e-mail.",
      },
    },
  });

  render(<RegisterForm />);

  await user.type(
    screen.getByLabelText("Nome"),
    "Sthefany Teste",
  );

  await user.type(
    screen.getByLabelText("E-mail"),
    "sthefany@example.com",
  );

  await user.type(
    screen.getByLabelText("Senha"),
    "Vitality123",
  );

  await user.type(
    screen.getByLabelText("Confirmar senha"),
    "Vitality123",
  );

  await user.click(screen.getByRole("checkbox"));

  await user.click(
    screen.getByRole("button", { name: "Criar conta" }),
  );

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Já existe uma conta cadastrada com este e-mail.",
  );

  expect(mockedRegisterUser).toHaveBeenCalledOnce();

  expect(
    screen.queryByText(/Conta criada com sucesso/i),
  ).not.toBeInTheDocument();
});
test("exibe uma mensagem para erros inesperados", async () => {
  const user = userEvent.setup();

  mockedRegisterUser.mockRejectedValueOnce(
    new Error("Falha de conexão"),
  );

  render(<RegisterForm />);

  await user.type(
    screen.getByLabelText("Nome"),
    "Sthefany Teste",
  );
  await user.type(
    screen.getByLabelText("E-mail"),
    "sthefany@example.com",
  );
  await user.type(
    screen.getByLabelText("Senha"),
    "Vitality123",
  );
  await user.type(
    screen.getByLabelText("Confirmar senha"),
    "Vitality123",
  );
  await user.click(screen.getByRole("checkbox"));

  await user.click(
    screen.getByRole("button", { name: "Criar conta" }),
  );

  expect(await screen.findByRole("alert")).toHaveTextContent(
    "Ocorreu um erro inesperado. Tente novamente.",
  );

  expect(mockedRegisterUser).toHaveBeenCalledOnce();

  expect(
    screen.queryByText(/Conta criada com sucesso/i),
  ).not.toBeInTheDocument();
});
});