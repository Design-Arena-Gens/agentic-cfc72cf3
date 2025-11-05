import { Brain, Sparkles, Workflow, ShieldCheck, BookOpen } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";
import { StepTimeline } from "@/components/StepTimeline";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ResourceLinks } from "@/components/ResourceLinks";
import { UseCaseShowcase } from "@/components/UseCaseShowcase";
import { HeaderCTA } from "@/components/HeaderCTA";

const learningSteps = [
  {
    step: 1,
    title: "Entenda o que a IA pode (e não pode) fazer",
    description:
      "Modelos de linguagem respondem perguntas, resumem textos e ajudam com ideias. Eles não substituem a análise humana em decisões críticas.",
    hint: "Regra de ouro: IA acelera, você valida."
  },
  {
    step: 2,
    title: "Escolha a ferramenta baseada na necessidade",
    description:
      "ChatGPT, Gemini, Copilot e Claude têm pontos fortes diferentes. Priorize interface, idioma e nível de controle que você precisa."
  },
  {
    step: 3,
    title: "Estruture bons prompts e contexto",
    description:
      "Descreva objetivo, público, tom e formato esperado. Compartilhe exemplos e limite de palavras para respostas mais úteis."
  },
  {
    step: 4,
    title: "Integre ao dia a dia com checklists",
    description:
      "Transforme tarefas repetitivas em fluxos semi-automáticos, usando a IA como copiloto e registrando o que funcionou."
  }
];

const features = [
  {
    title: "Escolha guiada de ferramentas",
    description:
      "Compare rapidamente os principais modelos com foco em idioma português, privacidade e integração.",
    icon: <Brain className="h-6 w-6" />
  },
  {
    title: "Fluxo de trabalho comprovado",
    description:
      "Um roteiro simples para transformar uma ideia em entrega usando IA sem se perder em detalhes técnicos.",
    icon: <Workflow className="h-6 w-6" />,
    variant: "accent" as const
  },
  {
    title: "Biblioteca de prompts editáveis",
    description:
      "Exemplos comentados para marketing, estudos, programação e atendimento que você pode adaptar.",
    icon: <Sparkles className="h-6 w-6" />
  },
  {
    title: "Boas práticas de segurança",
    description:
      "Checklist rápido sobre privacidade, direitos autorais e dados sensíveis ao usar IA no trabalho.",
    icon: <ShieldCheck className="h-6 w-6" />
  }
];

const useCases = [
  {
    title: "Planejamento de conteúdo semanal",
    description:
      "Organize pautas, roteiros e posts com base em público-alvo e tom de voz consistente.",
    personas: ["Marketing", "Criadores", "Social Media"]
  },
  {
    title: "Copiloto para estudos e aprendizagem",
    description:
      "Transforme PDFs em resumos, gere flashcards e receba explicações alternativas quando travar.",
    personas: ["Estudantes", "Professores"]
  },
  {
    title: "Suporte inteligente ao cliente",
    description:
      "Crie respostas semi-automatizadas com base em FAQ, mantendo empatia e personalização.",
    personas: ["CX", "Suporte", "Freelancers"]
  }
];

const faqs = [
  {
    question: "Preciso saber programar para usar essas IAs?",
    answer:
      "Não. A maior parte das ferramentas funciona por chat. Saber estruturar boas perguntas e revisar os resultados é mais importante do que código."
  },
  {
    question: "Como manter meus dados protegidos?",
    answer:
      "Evite enviar dados sensíveis, use políticas de acesso e prefira contas corporativas quando possível. Alguns serviços permitem desativar o uso dos seus dados para treinamento."
  },
  {
    question: "Qual IA é melhor para começar?",
    answer:
      "Comece com a que você tem acesso fácil. ChatGPT e Gemini são ótimos para texto; Copilot é excelente dentro do ecossistema Microsoft; Claude é ótimo para documentos longos."
  },
  {
    question: "A IA substitui profissionais?",
    answer:
      "Ela amplia a capacidade de quem sabe usar. Profissionais que unem contexto humano e ferramentas inteligentes ganham vantagem competitiva."
  }
];

const resources = [
  {
    title: "Guia de prompts em português",
    description:
      "Lista comentada com prompts baseados em pesquisas brasileiras e exemplos práticos.",
    url: "https://promptsbrasil.com/",
    category: "Prática"
  },
  {
    title: "Curso rápido: IA no trabalho",
    description:
      "Mini curso gratuito focado em aplicar IA para produtividade pessoal e gestão de tempo.",
    url: "https://www.alura.com.br/artigos/como-utilizar-inteligencia-artificial-para-facilitar-seu-trabalho",
    category: "Aprendizado"
  },
  {
    title: "Ferramentas recomendadas",
    description:
      "Coleção atualizada com recursos gratuitos e pagos para diferentes necessidades.",
    url: "https://www.futurepedia.io/",
    category: "Ferramentas"
  },
  {
    title: "Comunidade brasileira de IA",
    description:
      "Participe de discussões e tire dúvidas com quem já usa IA no dia a dia.",
    url: "https://discord.gg/inteligenciaartificial",
    category: "Comunidade"
  }
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 py-16 md:px-8 lg:px-0">
      <HeaderCTA />

      <section id="iniciar" className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-slate-900">
            Primeiros passos para usar IA sem complicação
          </h2>
          <p className="text-base text-slate-600">
            Use este plano para evoluir do zero à aplicação real. Cada etapa tem
            uma ação concreta para você aplicar no mesmo dia.
          </p>
          <StepTimeline steps={learningSteps} />
        </div>
        <div className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
          <h3 className="text-xl font-semibold text-slate-900">
            Checklist de preparação
          </h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li>
              ✓ Defina o objetivo do que você quer automatizar ou entender melhor
            </li>
            <li>✓ Separe materiais de apoio (textos, planilhas, dados)</li>
            <li>✓ Estabeleça limites: tempo, formato e tom da resposta</li>
            <li>✓ Decida o que precisa ser revisado manualmente antes de usar</li>
          </ul>
          <div className="rounded-2xl bg-brand-50 p-4 text-sm text-brand-800">
            <strong className="font-semibold">Dica:</strong> comece pequeno.
            Automatize uma tarefa semanal antes de expandir para todo o processo.
          </div>
        </div>
      </section>

      <section className="space-y-10">
        <div className="flex flex-col gap-3">
          <h2 className="text-3xl font-semibold text-slate-900">
            O que você encontra neste guia
          </h2>
          <p className="text-base text-slate-600">
            Um painel visual para entender rapidamente recursos essenciais e
            ganhar autonomia na hora de conversar com as IAs.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section className="space-y-12">
        <div className="space-y-3 text-center">
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Inspiração prática
          </span>
          <h2 className="text-3xl font-semibold text-slate-900">
            Como diferentes perfis já estão acelerando resultados
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-600">
            Identifique qual cenário combina com a sua realidade e adapte o fluxo
            a partir dos elementos sugeridos.
          </p>
        </div>
        <UseCaseShowcase items={useCases} />
      </section>

      <section className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-slate-900">
            Como montar prompts eficientes
          </h2>
          <p className="text-base text-slate-600">
            Use a fórmula CAPTA para organizar seus pedidos:
          </p>
          <div className="rounded-3xl border border-brand-200 bg-white p-6 shadow-sm">
            <ul className="space-y-3 text-sm text-slate-600">
              <li>
                <strong className="text-brand-700">C</strong>ontecsto: explique
                o cenário com referências concretas.
              </li>
              <li>
                <strong className="text-brand-700">A</strong>udiência: descreva
                para quem a resposta deve ser direcionada.
              </li>
              <li>
                <strong className="text-brand-700">P</strong>ropósito: deixe claro
                o resultado esperado.
              </li>
              <li>
                <strong className="text-brand-700">T</strong>om de voz: defina se
                será formal, técnico, descontraído etc.
              </li>
              <li>
                <strong className="text-brand-700">A</strong>valiação: peça
                critérios ou uma checagem da própria resposta.
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-slate-900 p-5 text-sm text-slate-100">
            <p className="font-semibold">Exemplo prático</p>
            <p className="mt-2">
              “Você é um consultor de atendimento ao cliente. Reescreva essa
              resposta para o público brasileiro, com tom empático e objetivo, em
              até 120 palavras. No final, liste 3 melhorias que devo revisar.”
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <BookOpen className="h-6 w-6 text-brand-600" />
            <h3 className="text-xl font-semibold text-slate-900">
              Matriz de ferramentas
            </h3>
          </div>
          <table className="w-full table-auto border-separate border-spacing-y-2 text-sm text-slate-600">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-slate-500">
                <th>Ferramenta</th>
                <th>Melhor para</th>
                <th>Diferencial</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr>
                <td className="rounded-l-xl bg-slate-50 p-3 font-medium text-slate-900">
                  ChatGPT
                </td>
                <td className="bg-slate-50 p-3">Respostas em português</td>
                <td className="rounded-r-xl bg-slate-50 p-3">
                  Ecossistema amplo de plugins
                </td>
              </tr>
              <tr>
                <td className="rounded-l-xl bg-slate-50 p-3 font-medium text-slate-900">
                  Gemini
                </td>
                <td className="bg-slate-50 p-3">Integração com Google</td>
                <td className="rounded-r-xl bg-slate-50 p-3">
                  Entendimento multimodal nativo
                </td>
              </tr>
              <tr>
                <td className="rounded-l-xl bg-slate-50 p-3 font-medium text-slate-900">
                  Copilot
                </td>
                <td className="bg-slate-50 p-3">Ambiente Microsoft 365</td>
                <td className="rounded-r-xl bg-slate-50 p-3">
                  Integração com Teams e Outlook
                </td>
              </tr>
              <tr>
                <td className="rounded-l-xl bg-slate-50 p-3 font-medium text-slate-900">
                  Claude
                </td>
                <td className="bg-slate-50 p-3">Documentos longos</td>
                <td className="rounded-r-xl bg-slate-50 p-3">
                  Resumos precisos e seguros
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-slate-900">
            Recursos para continuar evoluindo
          </h2>
          <p className="text-base text-slate-600">
            Salve esta curadoria para explorar quando surgir uma nova tarefa ou
            habilidade que você quer dominar.
          </p>
        </div>
        <div className="rounded-3xl border border-brand-200 bg-brand-50/70 p-6 text-sm text-brand-700">
          <p className="font-semibold">Atualização contínua</p>
          <p className="mt-2">
            As ferramentas de IA mudam rápido. Reserve 30 minutos por semana para
            testar novidades e registrar aprendizados principais.
          </p>
        </div>
        <div className="lg:col-span-2">
          <ResourceLinks resources={resources} />
        </div>
      </section>

      <section className="space-y-8 rounded-4xl border border-slate-200 bg-white p-10 shadow-sm">
        <div className="space-y-3">
          <h2 className="text-3xl font-semibold text-slate-900">
            Perguntas frequentes
          </h2>
          <p className="text-base text-slate-600">
            Respostas diretas sobre dúvidas comuns de quem está começando agora.
          </p>
        </div>
        <FAQAccordion items={faqs} />
      </section>

      <section className="space-y-6 rounded-4xl border border-brand-200 bg-white p-10 text-center shadow-lg">
        <h2 className="text-3xl font-semibold text-slate-900">
          Pronto para colocar em prática?
        </h2>
        <p className="mx-auto max-w-2xl text-base text-slate-600">
          Comece com um objetivo simples, duplique o que funcionou e registre os
          resultados. A curva de aprendizado diminui quando você transforma o uso
          da IA em hábito.
        </p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="https://docs.google.com/spreadsheets/d/1vPromptChecklist"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Baixar checklist em Google Sheets
          </a>
          <a
            href="mailto:contato@seuai.com?subject=Quero%20aplicar%20IA%20na%20minha%20rotina"
            className="rounded-full border border-brand-200 bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50"
          >
            Receba orientações personalizadas
          </a>
        </div>
      </section>

      <footer className="py-8 text-center text-xs text-slate-500">
        Feito para quem quer usar IA agora, sem complicação técnica.
      </footer>
    </main>
  );
}
