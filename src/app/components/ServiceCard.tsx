import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  outcomes: string[];
  capabilities: string[];
  caseStudyLink: string;
  detailLink: string;
  accentColor: string;
  ctaLabel: string;
  proofStat: string;
  proofLabel: string;
}

export function ServiceCard({
  title,
  description,
  icon: Icon,
  outcomes,
  detailLink,
  accentColor,
  ctaLabel,
  proofStat,
  proofLabel,
}: ServiceCardProps) {
  const primaryOutcome = outcomes[0];
  const primaryMatch = primaryOutcome?.match(/^(.{2,16}?(?:%|weeks|x|X|ms|s))\s*(.*)$/i);
  const primaryValue = primaryMatch ? primaryMatch[1] : null;
  const primaryText = primaryMatch ? primaryMatch[2] : primaryOutcome;

  return (
    <article className="bg-white border border-gray-200 rounded-2xl p-7 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
      <div 
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 border border-black/5 shadow-sm"
        style={{ backgroundColor: `${accentColor}15` }}
      >
        <Icon className="w-6 h-6" style={{ color: accentColor }} aria-hidden="true" />
      </div>
      
      <h3 className="text-2xl font-bold tracking-tight mb-2 text-[var(--color-navy)]">{title}</h3>
      <p className="text-[var(--color-text-muted)] mb-5 leading-relaxed">{description}</p>
      
      {primaryOutcome && (
        <div className="mb-6 rounded-xl border border-black/5 px-4 py-4" style={{ backgroundColor: `${accentColor}14` }}>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-1">Primary Business Outcome</p>
          {primaryValue ? (
            <div className="space-y-1">
              <p className="text-4xl md:text-5xl font-black leading-none" style={{ color: accentColor }}>{primaryValue}</p>
              <p className="text-base md:text-lg font-bold leading-tight" style={{ color: accentColor }}>{primaryText}</p>
            </div>
          ) : (
            <p className="text-2xl font-black leading-tight" style={{ color: accentColor }}>{primaryOutcome}</p>
          )}
        </div>
      )}

      <div className="mb-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-soft-bg)] px-4 py-3">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-1">Proof Signal</p>
        <p className="text-xl font-black text-[var(--color-navy)] leading-tight">{proofStat}</p>
        <p className="text-sm text-[var(--color-text-muted)]">{proofLabel}</p>
      </div>

      <div className="pt-4 border-t border-[var(--color-border)]">
        <Link
          to={detailLink}
          className="flex w-full items-center justify-center space-x-2 px-4 py-2.5 border border-[var(--color-border)] rounded-lg hover:border-[var(--color-navy)] transition-colors no-underline text-[var(--color-text)] font-medium"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
