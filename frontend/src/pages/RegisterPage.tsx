import { Link } from "react-router-dom";

import { RegisterForm } from "../components/forms/RegisterForm";

export function RegisterPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <section className="hidden flex-col justify-between border-r border-zinc-800 p-12 lg:flex">
          <div>
            <p className="text-3xl font-bold tracking-wide text-emerald-400">
              VITALITY
            </p>

            <p className="mt-1 text-xs font-semibold tracking-[0.22em] text-zinc-400">
              ELITE PERFORMANCE
            </p>
          </div>

          <div className="max-w-lg">
            <span className="inline-flex rounded-full border border-emerald-900 bg-emerald-950/40 px-3 py-1 text-xs font-medium text-emerald-300">
              Acompanhamento pessoal
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight">
              Acompanhe sua evolução com dados reais.
            </h1>

            <p className="mt-5 text-lg leading-8 text-zinc-400">
              Registre medidas, acompanhe sua dieta e visualize
              mudanças que nem sempre são percebidas no dia a dia.
            </p>

            <ul className="mt-8 space-y-4 text-zinc-300">
              <li className="flex items-center gap-3">
                <span className="text-emerald-400">✓</span>
                Seus dados organizados em um só lugar
              </li>

              <li className="flex items-center gap-3">
                <span className="text-emerald-400">✓</span>
                Evolução corporal acompanhada ao longo do tempo
              </li>

              <li className="flex items-center gap-3">
                <span className="text-emerald-400">✓</span>
                Mais autonomia para cuidar da sua rotina
              </li>
            </ul>
          </div>

          <p className="text-sm text-zinc-600">
            VITALITY — evolução construída com consistência.
          </p>
        </section>

        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-12">
          <div className="w-full max-w-md">
            <div className="mb-10 text-center lg:hidden">
              <p className="text-3xl font-bold tracking-wide text-emerald-400">
                VITALITY
              </p>

              <p className="mt-1 text-xs font-semibold tracking-[0.22em] text-zinc-400">
                ELITE PERFORMANCE
              </p>
            </div>

            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 shadow-2xl shadow-black/30 sm:p-8">
              <div className="mb-7">
                <p className="text-sm font-medium text-emerald-400">
                  Comece sua jornada
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  Crie sua conta
                </h2>

                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  Preencha seus dados para começar a acompanhar sua
                  evolução.
                </p>
              </div>

              <RegisterForm />
            </div>

            <p className="mt-6 text-center text-sm text-zinc-400">
              Já possui uma conta?{" "}
              <Link
                to="/login"
                className="font-medium text-emerald-400 transition hover:text-emerald-300"
              >
                Entrar
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}