interface Props {
  percent: number;
  label?: string;
}

export function ProgressBar({ percent, label }: Props) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <div>
      {label && <div className="mb-2 text-xs uppercase tracking-widest text-mute">{label}</div>}
      <div className="h-2 overflow-hidden rounded-full bg-surface2">
        <div
          className="h-full bg-accent transition-all"
          style={{ width: `${clamped}%` }}
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
          role="progressbar"
        />
      </div>
      <p className="mt-2 text-xs text-mute">{clamped}% abgeschlossen</p>
    </div>
  );
}
