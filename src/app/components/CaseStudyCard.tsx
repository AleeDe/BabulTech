import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface CaseStudyCardProps {
  id: string;
  client: string;
  title: string;
  problem: string;
  services: string[];
  transformationType?: string;
  testimonial?: string;
  metrics: Array<{ value: string; label: string }>;
  imageUrl?: string;
  accentColor: string;
}

export function CaseStudyCard({
  id,
  client,
  title,
  problem,
  services,
  transformationType,
  testimonial,
  metrics,
  imageUrl,
  accentColor,
}: CaseStudyCardProps) {
  return (
    <article className="bg-white border border-[var(--color-border)] rounded-lg overflow-hidden hover:shadow-xl transition-shadow group">
      {imageUrl && (
        <div className="aspect-[16/7] bg-[var(--color-soft-bg)] overflow-hidden">
          <img 
            src={imageUrl} 
            alt={`${title} case study`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {transformationType && (
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-[var(--color-soft-bg)] text-[var(--color-navy)] border border-[var(--color-border)]">
              {transformationType}
            </span>
          )}
          {services.map((service, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium rounded-full text-white"
              style={{ backgroundColor: accentColor }}
            >
              {service}
            </span>
          ))}
        </div>
        
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-sm text-[var(--color-text-muted)] mb-2">{client}</p>
        <p className="text-[var(--color-text-muted)] mb-4 line-clamp-2">{problem}</p>
        
        <div className="grid grid-cols-3 gap-3 mb-4 py-4 border-t border-b border-[var(--color-border)] bg-[var(--color-soft-bg)]/40 rounded-lg">
          {metrics.slice(0, 3).map((metric, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl md:text-3xl font-black leading-none" style={{ color: accentColor }}>
                {metric.value}
              </div>
              <div className="text-xs font-medium text-[var(--color-text-muted)] mt-1">{metric.label}</div>
            </div>
          ))}
        </div>

        {testimonial && (
          <div className="mb-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-soft-bg)] px-4 py-3">
            <p className="text-sm text-[var(--color-text)] italic">"{testimonial}"</p>
          </div>
        )}
        
        <Link
          to={`/case-studies/${id}`}
          className="flex items-center justify-between px-4 py-2 border border-[var(--color-border)] rounded-lg hover:border-[var(--color-navy)] transition-colors no-underline text-[var(--color-text)] group-hover:border-[var(--color-navy)]"
        >
          <span>Read Full Case Study</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}
