import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  as: As = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
}) {
  return (
    <As
      className={`rounded-xl border border-line bg-bg p-6 shadow-card/0 hover:shadow-card transition ${className}`}
    >
      {children}
    </As>
  );
}

export function EmptyState({
  title,
  body,
  cta,
}: {
  title: string;
  body: string;
  cta?: ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-10 text-center">
      <div className="text-lg font-semibold">{title}</div>
      <p className="mt-2 text-mute text-sm max-w-md mx-auto leading-relaxed">{body}</p>
      {cta && <div className="mt-6">{cta}</div>}
    </div>
  );
}
