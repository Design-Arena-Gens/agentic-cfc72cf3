import { Sparkles, PlayCircle } from "lucide-react";

export function HeaderCTA() {
  return (
    <section className="relative overflow-hidden rounded-4xl border border-brand-200 bg-gradient-to-br from-brand-50 via-white to-brand-100 p-10 text-slate-900 shadow-xl">
      <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-brand-200/40 blur-3xl" />
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-wide text-brand-600 shadow-sm">
            <Sparkles className="h-4 w-4" />
            Inteligência Artificial na prática
          </span>
          <h1 className="text-4xl font-semibold md:text-5xl">
            Descomplique o uso das novas IAs com um{" "}
            <span className="gradient-text">guia rápido</span> e direto.
          </h1>
          <p className="text-base text-slate-700">
            Aprenda como tirar proveito das ferramentas mais recentes, estrutura
            fluxos de trabalho eficientes e descubra ideias de aplicação para a
            sua realidade — tudo em português simples.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#iniciar"
              className="flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              Começar agora
            </a>
            <a
              href="https://youtu.be/GF8t0ZL7Z8U"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50"
            >
              <PlayCircle className="h-5 w-5" />
              Ver demonstração
            </a>
          </div>
        </div>
        <div className="w-full max-w-sm rounded-3xl border border-brand-100 bg-white p-6 shadow-lg">
          <p className="text-sm font-medium uppercase tracking-wide text-brand-600">
            Checklist rápido
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>• Tenha uma pergunta clara ou objetivo específico</li>
            <li>• Escolha a ferramenta certa para o seu caso</li>
            <li>• Combine IA com o conhecimento humano</li>
            <li>• Revise e personalize as respostas geradas</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
