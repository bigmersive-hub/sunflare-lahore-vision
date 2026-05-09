import { Star } from "lucide-react";

interface Props {
  name: string;
  initial: string;
  date: string;
  text: string;
  color?: string;
}

export function ReviewCard({ name, initial, date, text, color = "hsl(var(--solar-orange))" }: Props) {
  return (
    <article className="rounded-2xl bg-white border border-border shadow-card p-6 flex flex-col h-full">
      <header className="flex items-center gap-3 mb-3">
        <span
          className="h-10 w-10 rounded-full flex items-center justify-center text-white font-bold"
          style={{ background: color }}
          aria-hidden
        >
          {initial}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-solar-text truncate">{name}</p>
          <p className="text-xs text-solar-text-muted">{date}</p>
        </div>
        {/* Google "G" mark */}
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-label="Posted on Google">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" />
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.99.66-2.25 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
          <path fill="#FBBC05" d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.77.42 3.45 1.18 4.95l3.66-2.84Z" />
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
        </svg>
      </header>
      <div className="flex items-center gap-0.5 mb-3 text-solar-yellow">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4" fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <p className="text-solar-text leading-relaxed text-sm flex-1">{text}</p>
      <p className="mt-4 text-xs text-solar-text-muted">Posted on Google</p>
    </article>
  );
}