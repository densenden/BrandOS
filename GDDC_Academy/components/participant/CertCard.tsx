import Link from "next/link";

interface Props {
  code: string;
  programName: string;
  issuedAt: string;
  validUntil: string | null;
  watermarkKind: "none" | "bw" | "kritis";
  status: "valid" | "expired" | "revoked";
}

export function CertCard({ code, programName, issuedAt, validUntil, watermarkKind, status }: Props) {
  const statusClass =
    status === "valid"
      ? "bg-success/10 text-success"
      : status === "revoked"
        ? "bg-danger/10 text-danger"
        : "bg-surface2 text-mute";
  return (
    <div className="rounded-xl border border-line bg-bg p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold">{programName}</p>
          <p className="mt-1 font-mono text-xs text-mute">
            Code {code} · ausgestellt {new Date(issuedAt).toLocaleDateString("de-DE")}
            {validUntil && ` · gültig bis ${new Date(validUntil).toLocaleDateString("de-DE")}`}
          </p>
        </div>
        <span className={`rounded px-2 py-1 text-[10px] uppercase tracking-wider ${statusClass}`}>
          {status}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between text-sm">
        {watermarkKind !== "none" && (
          <span className="rounded bg-accentSoft px-2 py-1 text-[10px] uppercase tracking-wider">
            {watermarkKind}
          </span>
        )}
        <Link href={`/verify/${code}` as never} className="font-medium underline">
          Verify-Seite
        </Link>
      </div>
    </div>
  );
}
