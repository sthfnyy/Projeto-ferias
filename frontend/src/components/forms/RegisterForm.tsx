import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useState } from "react";
import { useForm } from "react-hook-form";

import {
  registerSchema,
  type RegisterFormData,
} from "../../schemas/registerSchema";
import { registerUser } from "../../services/authService";
import type { ApiErrorResponse } from "../../types/auth";
import { FieldError } from "./FieldError";

export function RegisterForm() {
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      passwordConfirmation: "",
      termsAccepted: false,
    },
  });

  async function onSubmit(formData: RegisterFormData) {
    setServerError("");
    setSuccessMessage("");

    try {
      const user = await registerUser(formData);

      setSuccessMessage(
        `Conta criada com sucesso. Bem-vinda, ${user.name}!`,
      );

      reset();
    } catch (error) {
      if (axios.isAxiosError<ApiErrorResponse>(error)) {
        setServerError(
          error.response?.data.detail ??
            "Não foi possível realizar o cadastro.",
        );
        return;
      }

      setServerError(
        "Ocorreu um erro inesperado. Tente novamente.",
      );
    }
  }

  return (
    <form
      className="space-y-5"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      <div>
        <label
          htmlFor="name"
          className="mb-2 block text-sm font-medium text-zinc-200"
        >
          Nome
        </label>

        <input
          id="name"
          type="text"
          autoComplete="name"
          placeholder="Digite seu nome"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none transition focus:border-emerald-400"
          {...register("name")}
        />

        <FieldError
          id="name-error"
          message={errors.name?.message}
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-zinc-200"
        >
          E-mail
        </label>

        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="nome@exemplo.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none transition focus:border-emerald-400"
          {...register("email")}
        />

        <FieldError
          id="email-error"
          message={errors.email?.message}
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-zinc-200"
        >
          Senha
        </label>

        <input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="Crie uma senha segura"
          aria-invalid={Boolean(errors.password)}
          aria-describedby={
            errors.password ? "password-error" : undefined
          }
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none transition focus:border-emerald-400"
          {...register("password")}
        />

        <FieldError
          id="password-error"
          message={errors.password?.message}
        />
      </div>

      <div>
        <label
          htmlFor="passwordConfirmation"
          className="mb-2 block text-sm font-medium text-zinc-200"
        >
          Confirmar senha
        </label>

        <input
          id="passwordConfirmation"
          type="password"
          autoComplete="new-password"
          placeholder="Digite a senha novamente"
          aria-invalid={Boolean(errors.passwordConfirmation)}
          aria-describedby={
            errors.passwordConfirmation
              ? "password-confirmation-error"
              : undefined
          }
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-zinc-100 outline-none transition focus:border-emerald-400"
          {...register("passwordConfirmation")}
        />

        <FieldError
          id="password-confirmation-error"
          message={errors.passwordConfirmation?.message}
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-300">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 accent-emerald-400"
            aria-invalid={Boolean(errors.termsAccepted)}
            aria-describedby={
              errors.termsAccepted ? "terms-error" : undefined
            }
            {...register("termsAccepted")}
          />

          <span>
            Li e aceito os termos de uso e a política de
            privacidade.
          </span>
        </label>

        <FieldError
          id="terms-error"
          message={errors.termsAccepted?.message}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="rounded-lg border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-300"
        >
          {serverError}
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="rounded-lg border border-emerald-800 bg-emerald-950/50 px-4 py-3 text-sm text-emerald-300"
        >
          {successMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-emerald-400 px-4 py-3 font-semibold text-zinc-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Criando conta..." : "Criar conta"}
      </button>
    </form>
  );
}