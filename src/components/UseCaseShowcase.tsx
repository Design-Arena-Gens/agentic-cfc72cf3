"use client";

import { motion } from "framer-motion";

type UseCase = {
  title: string;
  description: string;
  personas: string[];
};

type UseCaseShowcaseProps = {
  items: UseCase[];
};

export function UseCaseShowcase({ items }: UseCaseShowcaseProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((item, index) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-500">
            Caso de uso
          </span>
          <h4 className="text-lg font-semibold text-slate-900">{item.title}</h4>
          <p className="text-sm text-slate-600">{item.description}</p>
          <div className="flex flex-wrap gap-2 pt-2">
            {item.personas.map((persona) => (
              <span
                key={persona}
                className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700"
              >
                {persona}
              </span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
