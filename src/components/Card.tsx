import type { ReactNode } from "react";

export function Card({
  title,
  description,
  icon,
  href,
}: {
  title: string;
  description: string;
  icon?: ReactNode;
  href?: string;
}) {
  const content = (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-zinc-950">
          {icon ?? <span className="text-sm font-semibold">•</span>}
        </div>
        <div className="min-w-0">
          <div className="text-base font-semibold text-zinc-950 dark:text-zinc-50">
            {title}
          </div>
          <div className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {description}
          </div>
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return content;
}
