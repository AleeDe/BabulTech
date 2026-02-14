import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import {
  Cloud,
  Database,
  Workflow,
  Lock,
  BarChart3,
  Zap,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  LineChart,
  Layers,
} from 'lucide-react';

export function SalesforcePage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1B66E3] to-[#1557c4] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl">
              <div className="flex items-center space-x-2 mb-4">
                <Cloud className="w-8 h-8" />
                <span className="text-lg font-medium">Salesforce Revenue Architecture</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Re-Architect Your CRM to Accelerate Revenue - Not Just Track It
              </h1>
              <p className="text-xl text-gray-100 mb-8">
                We redesign Salesforce around your real revenue workflows, eliminating manual work,
                improving forecast accuracy, and accelerating sales cycles with governance-first delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-[#1B66E3] rounded-lg hover:bg-gray-100 transition-colors no-underline text-lg font-medium"
                >
                  <span>Schedule Salesforce Architecture Review</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/case-studies/salesforce-manufacturing"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors no-underline text-lg font-medium border border-white/20"
                >
                  <span>View Manufacturing Case Study</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Typical Engagement', value: '$40k-$120k' },
                  { label: 'Delivery Window', value: '6-12 Weeks' },
                  { label: 'Proof', value: '75% Manual Process Reduction' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-white/10 border border-white/20 px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.14em] text-blue-100 font-semibold">{item.label}</p>
                    <p className="text-lg font-bold text-white mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Revenue Outcomes for Leadership Teams</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Salesforce should improve financial predictability, reduce operational drag, and create measurable growth leverage.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: LineChart,
                value: '30-45%',
                title: 'Sales Cycle Reduction',
                description: 'Workflow automation removes approval bottlenecks and handoff friction.',
                industry: 'Best fit: Manufacturing and B2B SaaS quote-to-cash motions.',
                proof: 'Manufacturing client, 6-week engagement'
              },
              {
                icon: BarChart3,
                value: 'Forecast Accuracy',
                title: 'Executive-Level Visibility',
                description: 'Pipeline governance and KPI modeling support predictable forecasting.',
                industry: 'Best fit: SaaS and Fintech teams managing board-level reporting.'
              },
              {
                icon: Zap,
                value: '18%',
                title: 'Avg Revenue Lift',
                description: 'Revenue architecture redesign aligns CRM behavior to real GTM workflows.',
                industry: 'Best fit: Growth-stage teams scaling across channels and regions.'
              }
            ].map((outcome, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[var(--color-soft-bg)] p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <outcome.icon className="w-10 h-10 text-[#1B66E3] mb-4" />
                  <p className="text-4xl font-black text-[#1B66E3] leading-none mb-2">{outcome.value}</p>
                  <h3 className="text-xl font-semibold mb-3">{outcome.title}</h3>
                  <p className="text-[var(--color-text-muted)] mb-3">{outcome.description}</p>
                  {outcome.proof && (
                    <p className="inline-flex items-center rounded-full bg-[#1B66E3]/10 border border-[#1B66E3]/20 px-3 py-1 text-xs font-semibold text-[#1557c4] mb-3">
                      Proof: {outcome.proof}
                    </p>
                  )}
                  <p className="text-sm font-medium text-[var(--color-text)]">{outcome.industry}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Revenue System Architecture Capabilities</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                We structure Salesforce as a revenue operating system, not a disconnected admin tool.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Database,
                title: 'Revenue Data Architecture',
                items: [
                  'Pipeline and deal data model redesign',
                  'Data validation and quality controls',
                  'Cross-functional object relationships',
                  'Clean migration and deduplication strategy'
                ]
              },
              {
                icon: Workflow,
                title: 'Workflow and Automation Design',
                items: [
                  'Approval logic by revenue stage',
                  'Quote-to-cash automation pathways',
                  'Flow architecture for handoff control',
                  'SLA-aware task and alert orchestration'
                ]
              },
              {
                icon: Layers,
                title: 'Enterprise Integration Strategy',
                items: [
                  'ERP, billing, and finance system sync',
                  'Marketing and product telemetry alignment',
                  'API architecture and fault-handling design',
                  'Integration observability and ownership'
                ]
              },
              {
                icon: ShieldCheck,
                title: 'Governance and Access Control',
                items: [
                  'Role hierarchy and permission architecture',
                  'Change control with approval checkpoints',
                  'Release governance and rollback planning',
                  'Audit trail and compliance-ready setup'
                ]
              },
              {
                icon: BarChart3,
                title: 'Executive Analytics and KPI Modeling',
                items: [
                  'Board-ready forecasting dashboards',
                  'Revenue funnel and stage conversion KPIs',
                  'Pipeline health and risk indicators',
                  'Leading indicator reporting model'
                ]
              },
              {
                icon: Cloud,
                title: 'Platform Scale and Adoption',
                items: [
                  'Lightning UX alignment to real workflows',
                  'Adoption instrumentation by user role',
                  'Operational playbooks for admins and leaders',
                  'Continuous optimization roadmap'
                ]
              }
            ].map((capability, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <capability.icon className="w-8 h-8 text-[#1B66E3] mb-4" />
                  <h3 className="text-lg font-semibold mb-3">{capability.title}</h3>
                  <ul className="space-y-2">
                    {capability.items.map((item, i) => (
                      <li key={i} className="text-sm text-[var(--color-text-muted)] flex items-start">
                        <span className="mr-2 text-[#1B66E3]">-</span>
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

      {/* Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Governance-First Salesforce Modernization Model</h2>
              <p className="text-lg text-[var(--color-text-muted)] mb-8">
                We do not just configure Salesforce. We run a structured modernization program with risk control, executive visibility, and adoption accountability.
              </p>
              <div className="space-y-6">
                {[
                  {
                    step: '1',
                    title: 'Revenue Workflow Audit',
                    description: 'Map sales motion, identify bottlenecks, and establish baseline KPIs for executive reporting.'
                  },
                  {
                    step: '2',
                    title: 'Architecture and Governance Design',
                    description: 'Define data model, integration controls, and change governance with a risk register.'
                  },
                  {
                    step: '3',
                    title: 'Build with Controlled Rollout',
                    description: 'Implement in milestone sprints, run UAT gates, and share weekly leadership updates.'
                  },
                  {
                    step: '4',
                    title: 'Adoption and KPI Stabilization',
                    description: 'Drive role-based enablement, monitor adoption metrics, and optimize for revenue outcomes.'
                  }
                ].map((step, index) => (
                  <div key={index} className="flex space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#1B66E3] text-white rounded-full flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                      <p className="text-[var(--color-text-muted)]">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-xl border border-[var(--color-border)] bg-[var(--color-soft-bg)] p-6">
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--color-text-muted)] mb-3">Risk Mitigation Built In</p>
                <div className="space-y-2 text-sm text-[var(--color-text)]">
                  <p>- Scope change control through governance checkpoints</p>
                  <p>- Weekly executive milestone and risk reporting</p>
                  <p>- Adoption KPI tracking by function and user role</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="bg-[var(--color-soft-bg)] p-8 rounded-xl border border-[var(--color-border)]">
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--color-text-muted)] mb-3">
                  Revenue Architecture Flow Map
                </p>
                <div className="rounded-xl bg-white border border-[var(--color-border)] p-4 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
                    {[
                      'Lead Intake',
                      'Qualification',
                      'Quote & Approvals',
                      'Closed-Won Handoff',
                      'Executive Forecasting',
                    ].map((node, idx) => (
                      <div key={node} className="flex items-center gap-2">
                        <div className="w-full rounded-lg border border-[#1B66E3]/20 bg-[#1B66E3]/10 px-3 py-2 text-xs font-semibold text-[#1557c4] text-center">
                          {node}
                        </div>
                        {idx < 4 && <ArrowRight className="hidden md:block w-4 h-4 text-[#1B66E3]" />}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)] mb-3">
                  Strategic POV
                </p>
                <h3 className="text-2xl font-bold mb-4">Most Salesforce orgs fail due to poor architecture - not poor software.</h3>
                <h4 className="text-xl font-semibold mb-6">Common Salesforce Challenges We Solve</h4>
                <div className="space-y-4">
                  {[
                    'Sales reps spending hours on manual data entry',
                    'Inaccurate forecasting from inconsistent pipeline governance',
                    'Slow quote-to-cash due to manual approvals and siloed systems',
                    'Disconnected CRM, ERP, and marketing platforms',
                    'Low adoption because workflows do not match real team behavior',
                    'Data quality debt: duplicates, stale records, and unreliable reporting'
                  ].map((challenge, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-[#1B66E3] flex-shrink-0 mt-1" />
                      <p className="text-[var(--color-text)]">{challenge}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {[
                {
                  q: 'How long does a typical Salesforce revenue architecture engagement take?',
                  a: 'Most engagements run 6-12 weeks. Multi-business-unit programs with heavy integration and migration scope can extend further, but delivery remains milestone-based with weekly executive visibility.'
                },
                {
                  q: 'Do you work with existing Salesforce orgs or only new implementations?',
                  a: 'Both. We frequently re-architect existing orgs, remove technical debt, and align current setups to a stronger revenue system model.'
                },
                {
                  q: 'How do you ensure Salesforce adoption does not fail?',
                  a: 'We treat adoption as a governance KPI, not a post-launch task. We define role-based behaviors, track usage metrics, run leadership checkpoints, and tie workflow design directly to team incentives and operating cadence.'
                },
                {
                  q: 'Can you integrate Salesforce with ERP and other enterprise systems?',
                  a: 'Yes. We architect integration strategies across ERP, finance, marketing, and internal product systems with clear ownership, observability, and failure handling.'
                }
              ].map((faq, index) => (
                <details key={index} className="bg-white p-6 rounded-lg border border-[var(--color-border)]">
                  <summary className="font-semibold text-lg cursor-pointer hover:text-[#1B66E3]">
                    {faq.q}
                  </summary>
                  <p className="mt-4 text-[var(--color-text-muted)]">{faq.a}</p>
                </details>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1B66E3] to-[#1557c4] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Re-Architect Your Salesforce for Predictable Growth
            </h2>
            <p className="text-xl text-gray-100 mb-4">
              Schedule a Salesforce Architecture Review and get a clear path to faster revenue operations, stronger forecasting, and lower implementation risk.
            </p>
            <p className="text-base text-blue-100 font-medium mb-8">30-minute architecture review with delivery scope and risk framing.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-[#1B66E3] rounded-lg hover:bg-gray-100 transition-colors no-underline text-lg font-medium"
              >
                <span>Schedule Salesforce Architecture Review</span>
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
