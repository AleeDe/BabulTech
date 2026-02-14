import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import { ArrowRight, BriefcaseBusiness, Building2, CheckCircle2, Target, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { careerRoles, hiringValues, sixMonthSuccess, type CareerRole } from './careersData';

type RoleModalProps = {
  role: CareerRole;
  onClose: () => void;
};

function RoleModal({ role, onClose }: RoleModalProps) {
  return (
    <div className="fixed inset-0 z-[60] bg-black/60 p-4 sm:p-6" role="dialog" aria-modal="true">
      <div className="mx-auto max-w-4xl h-full max-h-[92vh] bg-white rounded-2xl border border-[var(--color-border)] shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 p-6 border-b border-[var(--color-border)]">
          <div>
            <h3 className="text-2xl font-bold mb-2">{role.title}</h3>
            <p className="text-[var(--color-text-muted)]">{role.location} | {role.type} | {role.experience}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg border border-[var(--color-border)] hover:bg-[var(--color-soft-bg)]"
            aria-label="Close role details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 pb-24 max-h-[calc(92vh-96px)]">
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm font-medium text-[var(--color-text-muted)]">{role.department}</p>
            <a
              href={`mailto:${role.applyEmail}?subject=Application - ${role.title}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-consultation)] text-white rounded-lg no-underline hover:bg-[#15803d] transition-colors font-medium"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <section className="mb-8">
            <h4 className="text-xl font-semibold mb-3">Role Overview</h4>
            <div className="space-y-3 text-[var(--color-text-muted)]">
              {role.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>

          <section className="mb-8">
            <h4 className="text-xl font-semibold mb-3">What You'll Do</h4>
            <ul className="space-y-2">
              {role.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-1 text-[var(--color-navy)]" />
                  <span className="text-[var(--color-text-muted)]">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h4 className="text-xl font-semibold mb-3">What We Expect</h4>
            <ul className="space-y-2">
              {role.expectations.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-1 text-[var(--color-navy)]" />
                  <span className="text-[var(--color-text-muted)]">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h4 className="text-xl font-semibold mb-3">Nice to Have</h4>
            <ul className="space-y-2">
              {role.niceToHave.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 text-[var(--color-navy)]">-</span>
                  <span className="text-[var(--color-text-muted)]">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mb-8">
            <h4 className="text-xl font-semibold mb-3">Compensation & Growth</h4>
            <p className="text-[var(--color-text-muted)]">{role.compensation}</p>
          </section>

          <section className="mb-8">
            <h4 className="text-xl font-semibold mb-3">Why This Role Matters</h4>
            <p className="text-[var(--color-text-muted)]">{role.whyItMatters}</p>
          </section>

          <Link to={`/careers/${role.id}`} className="text-[var(--color-navy)] hover:underline font-medium no-underline">
            View Full Role Details
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[var(--color-border)] p-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <span className="text-sm text-[var(--color-text-muted)]">Attach CV + LinkedIn link in your application email.</span>
            <a
              href={`mailto:${role.applyEmail}?subject=Application - ${role.title}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--color-consultation)] text-white rounded-lg no-underline hover:bg-[#15803d] transition-colors font-medium"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CareersPage() {
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>(null);

  const selectedRole = useMemo(
    () => careerRoles.find((role) => role.id === selectedRoleId) || null,
    [selectedRoleId]
  );

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl">
              <p className="text-sm uppercase tracking-[0.18em] text-gray-300 mb-4">Careers</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Build Revenue Systems That Power Enterprise Growth.</h1>
              <p className="text-xl text-gray-200 mb-10">
                We design and engineer mission-critical platforms for scaling B2B teams. If you care about architecture, performance, and real business impact, you will fit here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="#open-roles" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg no-underline font-medium hover:bg-[#15803d] transition-colors">
                  View Open Roles
                </a>
                <a href="#engineering-culture" className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/40 text-white rounded-lg no-underline font-medium hover:bg-white/10 transition-colors">
                  Learn About Our Engineering Culture
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section id="engineering-culture" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Work With Us</h2>
              <p className="text-[var(--color-text-muted)] max-w-3xl mx-auto">
                We operate with enterprise standards and measurable accountability. This is high-ownership work with direct business impact.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Work on enterprise-grade systems across CRM, integrations, and cloud infrastructure.',
              'Governance-first engineering culture with architecture reviews and delivery controls.',
              'Milestone-based accountability tied to client outcomes and production quality.',
              'Real ownership over decisions, not ticket-factory execution.',
              'Transparent performance expectations and direct feedback loops.',
              'Exposure to executive stakeholders and strategic system decisions.'
            ].map((item, index) => (
              <AnimatedSection key={item} delay={index * 0.08}>
                <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-lg p-6 h-full">
                  <p className="text-[var(--color-text)]">{item}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--color-soft-bg)] border-y border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Value</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {hiringValues.map((value, index) => (
              <AnimatedSection key={value} delay={index * 0.06}>
                <div className="bg-white rounded-lg border border-[var(--color-border)] p-5 text-center h-full">
                  <p className="font-semibold">{value}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatedSection>
              <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-xl p-7 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-[var(--color-navy)]" />
                  <h3 className="text-2xl font-bold">Our Hiring Philosophy</h3>
                </div>
                <p className="text-[var(--color-text-muted)] mb-0">
                  We hire engineers and consultants who think in systems, not tickets.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-xl p-7 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <Building2 className="w-6 h-6 text-[var(--color-navy)]" />
                  <h3 className="text-2xl font-bold">What Success Looks Like in 6 Months</h3>
                </div>
                <ul className="space-y-2">
                  {sixMonthSuccess.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-1 text-[var(--color-navy)]" />
                      <span className="text-[var(--color-text-muted)]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section id="open-roles" className="py-20 bg-white border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Open Roles</h2>
              <p className="text-[var(--color-text-muted)]">Clear expectations, meaningful ownership, and enterprise delivery standards.</p>
            </div>
          </AnimatedSection>

          <div className="space-y-5">
            {careerRoles.map((role, index) => (
              <AnimatedSection key={role.id} delay={index * 0.08}>
                <article className="border border-[var(--color-border)] rounded-xl p-6 bg-[var(--color-soft-bg)]">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <BriefcaseBusiness className="w-5 h-5 text-[var(--color-navy)]" />
                        <h3 className="text-2xl font-semibold">{role.title}</h3>
                      </div>
                      <p className="text-[var(--color-text-muted)] mb-2">{role.location} | {role.type} | {role.experience}</p>
                      <p className="text-sm font-medium text-[var(--color-text-muted)] mb-3">{role.department}</p>
                      <p className="text-[var(--color-text-muted)]">{role.summary}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 lg:items-center">
                      <button
                        onClick={() => setSelectedRoleId(role.id)}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--color-navy)] text-white rounded-lg hover:bg-[#152d4a] transition-colors"
                      >
                        View Role
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Apply with Intent</h2>
            <p className="text-xl text-[var(--color-text-muted)] mb-8">
              We are selective because our clients trust us with revenue-critical systems. Send your CV and LinkedIn profile with the role title in the subject line.
            </p>
            <a
              href="mailto:careers@babultech.com?subject=General Application - Revenue Systems Team"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg no-underline hover:bg-[#15803d] transition-colors text-lg font-medium"
            >
              Apply to Careers Team
              <ArrowRight className="w-5 h-5" />
            </a>
          </AnimatedSection>
        </div>
      </section>

      {selectedRole ? <RoleModal role={selectedRole} onClose={() => setSelectedRoleId(null)} /> : null}
    </div>
  );
}
