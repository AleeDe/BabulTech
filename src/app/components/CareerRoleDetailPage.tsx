import { Link, useParams } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { careerRoles } from './careersData';

export function CareerRoleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const role = id ? careerRoles.find((item) => item.id === id) : null;

  if (!role) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Role Not Found</h1>
          <Link to="/careers" className="inline-flex items-center gap-2 text-[var(--color-navy)] hover:underline no-underline">
            <ArrowLeft className="w-4 h-4" />
            Back to Careers
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="py-14 bg-[var(--color-soft-bg)] border-b border-[var(--color-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Link to="/careers" className="inline-flex items-center text-[var(--color-navy)] hover:underline mb-6 no-underline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Careers
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{role.title}</h1>
            <p className="text-lg text-[var(--color-text-muted)] mb-2">{role.location} | {role.type} | {role.experience}</p>
            <p className="text-[var(--color-text-muted)]">{role.department}</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-4">Role Overview</h2>
              <div className="space-y-3 text-[var(--color-text-muted)]">
                {role.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-4">What You'll Do</h2>
              <ul className="space-y-2">
                {role.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-[var(--color-navy)]" />
                    <span className="text-[var(--color-text-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-4">What We Expect</h2>
              <ul className="space-y-2">
                {role.expectations.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-1 text-[var(--color-navy)]" />
                    <span className="text-[var(--color-text-muted)]">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-4">Nice to Have</h2>
              <ul className="space-y-2 text-[var(--color-text-muted)]">
                {role.niceToHave.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </AnimatedSection>

            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-4">Compensation & Growth</h2>
              <p className="text-[var(--color-text-muted)]">{role.compensation}</p>
            </AnimatedSection>

            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-4">Why This Role Matters</h2>
              <p className="text-[var(--color-text-muted)]">{role.whyItMatters}</p>
            </AnimatedSection>
          </div>

          <div>
            <AnimatedSection delay={0.15}>
              <aside className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-xl p-6 sticky top-24">
                <h3 className="text-2xl font-bold mb-4">Apply Now</h3>
                <p className="text-[var(--color-text-muted)] mb-5">Attach your CV and LinkedIn profile. Include the role title in your email subject line.</p>
                <a
                  href={`mailto:${role.applyEmail}?subject=Application - ${role.title}`}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[var(--color-consultation)] text-white rounded-lg no-underline hover:bg-[#15803d] transition-colors font-medium"
                >
                  Submit Application
                  <ArrowRight className="w-4 h-4" />
                </a>
              </aside>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
