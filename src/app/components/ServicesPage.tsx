import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import { ServiceCard } from './ServiceCard';
import { Cloud, Code, Workflow, ArrowRight } from 'lucide-react';

export function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-blue-200 mb-4">
                Enterprise Revenue System Solutions
              </p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">How We Modernize Revenue Infrastructure</h1>
              <p className="text-xl text-gray-200">
                We help scaling B2B teams eliminate manual processes, modernize revenue architecture, and unlock measurable growth with reduced delivery risk.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <ServiceCard
                title="Salesforce Revenue Architecture"
                description="Re-architect CRM and RevOps workflows so your teams forecast better, sell faster, and execute with clean data."
                icon={Cloud}
                outcomes={[
                  '60-80% reduction in manual CRM operations',
                  'Improve forecast visibility for leadership',
                  'Accelerate quote-to-cash cycles'
                ]}
                capabilities={[
                  'Custom objects & automation flows',
                  'Third-party integrations (ERP, marketing tools)',
                  'Security & permissions architecture',
                  'Lightning Web Components',
                  'Apex triggers & batch processing'
                ]}
                caseStudyLink="/case-studies/salesforce-manufacturing"
                detailLink="/services/salesforce"
                accentColor="#1B66E3"
                ctaLabel="View Salesforce Architecture Approach"
                proofStat="75% Manual Process Reduction"
                proofLabel="Manufacturing CRM modernization in 3 weeks"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <ServiceCard
                title="Custom Revenue Platforms"
                description="Design and ship business-critical applications that remove handoff friction across sales, ops, and finance."
                icon={Code}
                outcomes={[
                  '8-12 weeks to launch critical platform',
                  'Unify fragmented tooling into one workflow',
                  'Scale reliably under enterprise load'
                ]}
                capabilities={[
                  'React, Node.js, Python stacks',
                  'RESTful & GraphQL APIs',
                  'AWS/Azure deployment & CI/CD',
                  'PostgreSQL, MongoDB databases',
                  'Microservices architecture'
                ]}
                caseStudyLink="/case-studies/healthcare-portal"
                detailLink="/services/fullstack"
                accentColor="#0E9384"
                ctaLabel="Explore Implementation Framework"
                proofStat="10 Weeks to Launch"
                proofLabel="Enterprise healthcare portal with secure integrations"
              />
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <ServiceCard
                title="High-Performance Digital Infrastructure"
                description="Build enterprise-grade web experiences that protect brand, performance, and publishing velocity at scale."
                icon={Workflow}
                outcomes={[
                  '90+ Core Web Vitals performance benchmark',
                  'Empower non-technical content teams',
                  'Lower platform security and uptime risk'
                ]}
                capabilities={[
                  'Custom block patterns & Gutenberg',
                  'Headless WordPress architectures',
                  'Performance optimization & CDN',
                  'WooCommerce customization',
                  'Multisite & enterprise setups'
                ]}
                caseStudyLink="/case-studies/media-platform"
                detailLink="/services/wordpress"
                accentColor="#4F46E5"
                ctaLabel="See Platform Delivery Model"
                proofStat="95 Performance Score"
                proofLabel="Media platform rebuild with faster editorial workflows"
              />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Industry Focus */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--color-navy)]">Industries We Serve</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                We specialize in revenue-critical systems for scaling B2B organizations where reliability and compliance are non-negotiable.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                name: 'B2B SaaS',
                detail: 'Subscription revenue ops, CPQ workflows, and forecasting visibility.'
              },
              {
                name: 'Manufacturing',
                detail: 'ERP-CRM integration, quoting automation, and distributor data sync.'
              },
              {
                name: 'Healthcare Tech',
                detail: 'Compliance-aware modernization with secure workflows and controls.'
              },
              {
                name: 'Fintech & Insurance',
                detail: 'Security-first digital infrastructure with auditable process design.'
              },
            ].map((industry, index) => (
              <AnimatedSection key={industry.name} delay={index * 0.08}>
                <div className="rounded-2xl border border-[var(--color-border)] bg-white px-5 py-6 shadow-sm h-full">
                  <p className="font-semibold text-[var(--color-navy)] mb-2">{industry.name}</p>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{industry.detail}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)] mb-3">
                Governance-First Delivery Model
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">The 4-Phase Revenue Modernization Framework</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Built for executive visibility, risk mitigation, and predictable delivery from audit to optimization.
              </p>
              <p className="text-base text-[var(--color-text)] max-w-3xl mx-auto mt-4">
                Most CRM transformations fail because integration governance is treated as an afterthought. Our model addresses governance risk before build begins.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.05}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
              {[
                { title: 'Typical Engagement', value: '$50k-$150k' },
                { title: 'Delivery Window', value: '6-12 Weeks' },
                { title: 'Governance Cadence', value: 'Weekly Executive Checkpoints' },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft-bg)] px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-text-muted)] font-semibold">{item.title}</p>
                  <p className="text-xl font-bold text-[var(--color-navy)] mt-1">{item.value}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                phase: 'Phase 1',
                title: 'Audit',
                duration: '1-2 weeks',
                activities: [
                  'Executive-level revenue bottleneck assessment',
                  'Integration and dependency mapping',
                  'Risk register with mitigation owners',
                  'Executive success metrics baseline'
                ]
              },
              {
                phase: 'Phase 2',
                title: 'Architecture',
                duration: '1-2 weeks',
                activities: [
                  'Target-state system architecture',
                  'Governance and change control model',
                  'Data and automation blueprint',
                  'Security and compliance design review'
                ]
              },
              {
                phase: 'Phase 3',
                title: 'Build',
                duration: '3-8 weeks',
                activities: [
                  'Milestone-based implementation',
                  'Weekly governance checkpoints',
                  'Quality, performance, and UAT gates',
                  'Executive progress and risk reporting'
                ]
              },
              {
                phase: 'Phase 4',
                title: 'Optimize',
                duration: 'Ongoing',
                activities: [
                  'Stabilization and enablement',
                  'Adoption and workflow tuning',
                  'Executive KPI tracking',
                  'Continuous improvement backlog'
                ]
              }
            ].map((phase, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] p-6 rounded-xl">
                  <div className="text-sm font-semibold text-[var(--color-navy)] mb-2">{phase.phase}</div>
                  <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                  <div className="text-sm text-[var(--color-text-muted)] mb-4">{phase.duration}</div>
                  <ul className="space-y-2">
                    {phase.activities.map((activity, i) => (
                      <li key={i} className="text-sm text-[var(--color-text-muted)] flex items-start">
                        <span className="mr-2 text-[var(--color-navy)]">•</span>
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.2}>
            <div className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft-bg)] p-6 md:p-7">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)] mb-3">
                Risk Mitigation
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  'No blind handoffs: every phase has named owners and checkpoints.',
                  'Scope control: change requests tracked through governance gates.',
                  'Adoption assurance: enablement and KPI reviews built into delivery.',
                ].map((item) => (
                  <div key={item} className="rounded-xl bg-white border border-[var(--color-border)] px-4 py-4">
                    <p className="text-sm text-[var(--color-text)] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Evaluate Your Current Architecture
            </h2>
            <p className="text-xl text-[var(--color-text-muted)] mb-8">
              We will assess your systems and outline the fastest path to measurable impact, with delivery scope and risk visibility upfront.
            </p>
            <p className="text-base font-semibold text-[var(--color-navy)] mb-8">
              Schedule a 30-minute Architecture Review.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors no-underline text-lg font-medium"
              >
                <span>Schedule Architecture Review</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/case-studies"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[var(--color-quote)] text-white rounded-lg hover:bg-[#ea580c] transition-colors no-underline text-lg font-medium"
              >
                <span>See Enterprise Case Studies</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
