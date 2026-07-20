import { z } from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "O nome deve ter pelo menos 2 caracteres.")
      .max(120, "O nome deve ter no máximo 120 caracteres."),

    email: z
      .string()
      .trim()
      .email("Informe um endereço de e-mail valido."),

    password: z
      .string()
      .min(8, "A senha deve ter pelo menos 8 caracteres.")
      .max(128, "A senha deve ter no máximo 128 caracteres.")
      .regex(/[a-z]/, "A senha deve conter uma letra minúscula.")
      .regex(/[A-Z]/, "A senha deve conter uma letra maiúscula.")
      .regex(/[0-9]/, "A senha deve conter um número."),

    passwordConfirmation: z.string(),

    termsAccepted: z
      .boolean()
      .refine((accepted) => accepted, {
        message: "Você precisa aceitar os termos de uso.",
      }),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    message: "As senhas não coincidem.",
    path: ["passwordConfirmation"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;