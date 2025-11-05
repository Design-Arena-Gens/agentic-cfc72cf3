import { ReactNode } from "react";
import clsx from "clsx";

type FeatureCardProps = {
  title: string;
  description: string;
  icon: ReactNode;
  variant?: "default" | "accent";
};

export function FeatureCard({
  title,
  description,
  icon,
  variant = "default"
}: FeatureCardProps) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-4 rounded-3xl border p-6 transition-transform duration-300 ease-out hover:-translate-y-1",
        variant === "accent"
          ? "border-brand-200 bg-white shadow-lg"
          : "border-slate-200 bg-slate-50/60"
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  );
}
