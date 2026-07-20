import { HealthStatus } from "./components/HealthStatus";

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-vitality-bg px-6 py-12 text-vitality-text">
      <section className="w-full max-w-3xl rounded-3xl border border-vitality-border bg-vitality-surface p-8 shadow-2xl shadow-black/20 sm:p-12">
        <div
          className="mb-8 grid size-12 place-items-center rounded-xl border border-vitality-green/30 bg-vitality-green/10 text-2xl text-vitality-green"
          aria-hidden="true"
        >
          ↗
        </div>
        <p className="mb-3 text-sm font-bold tracking-[0.2em] text-vitality-green uppercase">
          Fundação concluída
        </p>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
          O VITALITY começou.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-vitality-muted sm:text-lg">
          A interface React, TypeScript e Tailwind está configurada. Em breve,
          este espaço receberá os fluxos de cadastro, acompanhamento corporal e
          planejamento alimentar.
        </p>
        <dl className="mt-10 grid gap-3 sm:grid-cols-3">
          {[
            ["01", "React + TypeScript"],
            ["02", "Tailwind CSS"],
            ["03", "Qualidade automática"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="rounded-2xl border border-vitality-border bg-vitality-bg/50 p-4"
            >
              <dt className="text-xs font-bold text-vitality-green">
                {number}
              </dt>
              <dd className="mt-2 text-sm font-medium">{label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 border-t border-vitality-border pt-6">
          <HealthStatus />
        </div>
      </section>
    </main>
  );
}

export default App;
