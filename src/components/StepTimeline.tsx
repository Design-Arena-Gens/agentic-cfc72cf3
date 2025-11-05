type TimelineStep = {
  step: number;
  title: string;
  description: string;
  hint?: string;
};

type StepTimelineProps = {
  steps: TimelineStep[];
};

export function StepTimeline({ steps }: StepTimelineProps) {
  return (
    <ol className="relative flex flex-col gap-8 border-l border-slate-200 pl-6 md:pl-8">
      {steps.map((item) => (
        <li key={item.step} className="space-y-2">
          <div className="absolute -left-[9px] mt-1 flex h-4 w-4 items-center justify-center rounded-full border border-brand-500 bg-white" />
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Passo {item.step}
          </span>
          <h4 className="text-lg font-semibold text-slate-900">{item.title}</h4>
          <p className="text-sm text-slate-600">{item.description}</p>
          {item.hint ? (
            <p className="text-xs font-medium text-brand-700">{item.hint}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
