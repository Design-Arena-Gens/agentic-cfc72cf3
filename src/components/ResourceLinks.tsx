import { ArrowUpRight } from "lucide-react";

type Resource = {
  title: string;
  description: string;
  url: string;
  category: string;
};

type ResourceLinksProps = {
  resources: Resource[];
};

export function ResourceLinks({ resources }: ResourceLinksProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {resources.map((resource) => (
        <a
          key={resource.url}
          href={resource.url}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-lg"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            {resource.category}
          </span>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="text-base font-semibold text-slate-900">
                {resource.title}
              </h4>
              <p className="mt-1 text-sm text-slate-600">{resource.description}</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-brand-500 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </a>
      ))}
    </div>
  );
}
