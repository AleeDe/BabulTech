import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import {
  Code,
  Database,
  Cloud,
  Lock,
  Zap,
  CheckCircle2,
  ArrowRight,
  LineChart,
  Layers,
  ShieldCheck,
  Gauge,
} from 'lucide-react';

export function FullStackPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#0E9384] to-[#0c7a6e] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl">
              <div className="flex items-center space-x-2 mb-4">
                <Code className="w-8 h-8" />
                <span className="text-lg font-medium">Custom Revenue Platforms</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Custom Revenue Platforms Built to Eliminate Operational Friction
              </h1>
              <p className="text-xl text-gray-100 mb-8">
                We design and deliver mission-critical platforms that streamline operations,
                connect systems, and support predictable growth across your revenue workflows.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-[#0E9384] rounded-lg hover:bg-gray-100 transition-colors no-underline text-lg font-medium"
                >
                  <span>Schedule Platform Architecture Review</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/case-studies/healthcare-portal"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors no-underline text-lg font-medium border border-white/20"
                >
                  <span>View Platform Case Study</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Typical Engagement', value: '$50k-$150k' },
                  { label: 'Delivery Window', value: '6-12 Weeks' },
                  { label: 'Proof', value: '10 Weeks to Secure Launch' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-white/10 border border-white/20 px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.14em] text-emerald-100 font-semibold">{item.label}</p>
                    <p className="text-lg font-bold text-white mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Revenue-Critical Platforms We Build</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Built around business workflows first, so operations move faster with less manual overhead.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Layers,
                title: 'Customer Portals',
                description: 'Self-service systems that reduce support load and accelerate onboarding.',
                proof: '38% lower ticket volume in a B2B SaaS rollout.'
              },
              {
                icon: LineChart,
                title: 'Internal Workflow Platforms',
                description: 'Workflow platforms that eliminate spreadsheet-driven operations.',
                proof: '60% faster internal approvals across finance and ops.'
              },
              {
                icon: Database,
                title: 'Integration Layers and APIs',
                description: 'Secure integration layers that unify ERP, CRM, and billing systems.',
                proof: 'Real-time sync across 5 systems with monitored reliability.'
              }
            ].map((type, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[var(--color-soft-bg)] p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <type.icon className="w-9 h-9 text-[#0E9384] mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{type.title}</h3>
                  <p className="text-[var(--color-text-muted)] mb-4">{type.description}</p>
                  <p className="inline-flex items-center rounded-full bg-[#0E9384]/10 border border-[#0E9384]/20 px-3 py-1 text-xs font-semibold text-[#0b7a6e]">
                    Proof: {type.proof}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Standards */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Enterprise-Grade Engineering Standards</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Technology choices support reliability and scale, but our operating standard is business continuity and risk control.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Cloud,
                title: 'Cloud-Native Architecture',
                items: [
                  'Resilient service architecture for growth',
                  'Load-aware scaling and environment isolation',
                  'Performance-first deployment topology',
                  'Cost and capacity governance controls'
                ]
              },
              {
                icon: ShieldCheck,
                title: 'Security-First Design',
                items: [
                  'Role-based access and data controls',
                  'Secure authentication and session management',
                  'Threat-aware design reviews and hardening',
                  'Audit-ready implementation standards'
                ]
              },
              {
                icon: Gauge,
                title: 'Observability and Monitoring',
                items: [
                  'SLA and latency monitoring by workflow',
                  'Error tracing across services and APIs',
                  'Operational dashboards for leadership teams',
                  'Alerting playbooks with ownership mapping'
                ]
              },
              {
                icon: Zap,
                title: 'CI/CD and Release Governance',
                items: [
                  'Automated quality and regression gates',
                  'Controlled release promotion across stages',
                  'Rollback strategy and change controls',
                  'Documented deployment accountability'
                ]
              },
              {
                icon: Lock,
                title: 'Risk and Compliance Controls',
                items: [
                  'Data handling and retention guardrails',
                  'Access review and privilege management',
                  'Dependency and vulnerability governance',
                  'Compliance-ready operational artifacts'
                ]
              },
              {
                icon: Code,
                title: 'Performance Optimization at Scale',
                items: [
                  'API response and query optimization',
                  'Caching and throughput strategy',
                  'Frontend performance budgets',
                  'Continuous benchmark tracking'
                ]
              }
            ].map((area, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <area.icon className="w-8 h-8 text-[#0E9384] mb-4" />
                  <h3 className="text-lg font-semibold mb-3">{area.title}</h3>
                  <ul className="space-y-2">
                    {area.items.map((item, i) => (
                      <li key={i} className="text-sm text-[var(--color-text-muted)] flex items-start">
                        <span className="mr-2 text-[#0E9384]">-</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Model */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-center text-[var(--color-navy)] mb-4">Governance-Driven Platform Delivery</h2>
            <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto text-center mb-12">
              Milestone-based execution with risk controls, executive checkpoints, and architecture visibility from start to handoff.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                phase: 'Phase 1 - System Architecture and Risk Assessment',
                description: 'Map business-critical workflows, integration dependencies, and risk exposure before build decisions.',
                duration: 'Week 1-2'
              },
              {
                phase: 'Phase 2 - Controlled Build and Milestone Reviews',
                description: 'Deliver in controlled increments with quality gates and weekly executive milestone reporting.',
                duration: 'Week 3-8'
              },
              {
                phase: 'Phase 3 - Performance Hardening and Security Validation',
                description: 'Run load, security, and failure-path validations before production release approvals.',
                duration: 'Week 7-10'
              },
              {
                phase: 'Phase 4 - Stabilization and Operational Handoff',
                description: 'Enable teams, monitor adoption KPIs, and transition ownership with documented governance.',
                duration: 'Week 10-12+'
              }
            ].map((phase, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[var(--color-soft-bg)] p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <div className="flex items-start justify-between mb-3 gap-3">
                    <h3 className="text-xl font-semibold">{phase.phase}</h3>
                    <span className="text-sm text-[var(--color-text-muted)] bg-white px-3 py-1 rounded-full whitespace-nowrap">
                      {phase.duration}
                    </span>
                  </div>
                  <p className="text-[var(--color-text-muted)]">{phase.description}</p>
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
                  'Change control prevents scope drift during active delivery.',
                  'Executive checkpoints expose risks before they impact timeline.',
                  'Architecture docs and runbooks reduce post-launch dependency risk.',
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

      {/* Industry Fit */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Industry Platform Fit</h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'B2B SaaS: onboarding and subscription workflow platforms',
              'Manufacturing: dealer portals and quote-to-order integration',
              'Healthcare Tech: secure operational dashboards and compliance flows',
              'Fintech: controlled transaction workflows and audit visibility',
            ].map((item, index) => (
              <AnimatedSection key={item} delay={index * 0.08}>
                <div className="rounded-xl bg-white border border-[var(--color-border)] p-5 h-full">
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">{item}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-12 text-center text-[var(--color-navy)]">Why Teams Choose Babultech for Custom Platforms</h2>
            <div className="space-y-4">
              {[
                'We design platforms around business workflows first, not code structure.',
                'Engineering milestones are tied to executive KPIs and operating targets.',
                'Governance-first delivery reduces scope drift and deployment surprises.',
                'Production reliability, monitoring, and handoff controls are built in from day one.',
                'Post-launch optimization follows measurable adoption and performance KPIs.'
              ].map((point, index) => (
                <div key={index} className="flex items-start space-x-3 bg-[var(--color-soft-bg)] border border-[var(--color-border)] p-4 rounded-lg">
                  <CheckCircle2 className="w-6 h-6 text-[#0E9384] flex-shrink-0 mt-1" />
                  <p className="text-lg text-[var(--color-text)]">{point}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0E9384] to-[#0c7a6e] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Build Your Revenue-Critical Platform
            </h2>
            <p className="text-xl text-gray-100 mb-4">
              Schedule a platform architecture review to define scope, risk controls, and the fastest delivery path for your business-critical workflows.
            </p>
            <p className="text-base text-emerald-100 font-medium mb-8">30-minute review with engagement and timeline clarity.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-[#0E9384] rounded-lg hover:bg-gray-100 transition-colors no-underline text-lg font-medium"
              >
                <span>Schedule Platform Architecture Review</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/case-studies"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors no-underline text-lg font-medium border border-white/20"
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
