import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import {
  Workflow,
  Blocks,
  Zap,
  Shield,
  Gauge,
  CheckCircle2,
  ArrowRight,
  LineChart,
  Layers,
  Megaphone,
  Rocket,
} from 'lucide-react';

export function WordPressPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#4F46E5] to-[#4338ca] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl">
              <div className="flex items-center space-x-2 mb-4">
                <Workflow className="w-8 h-8" />
                <span className="text-lg font-medium">WordPress Revenue Infrastructure</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Turn WordPress Into a High-Performance Revenue Engine
              </h1>
              <p className="text-xl text-gray-100 mb-8">
                We build high-performance WordPress platforms that improve search visibility,
                accelerate campaign launches, and support scalable growth with governance-ready operations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/book-consultation"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-[#4F46E5] rounded-lg hover:bg-gray-100 transition-colors no-underline text-lg font-medium"
                >
                  <span>Schedule WordPress Architecture Review</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/case-studies/media-platform"
                  className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-colors no-underline text-lg font-medium border border-white/20"
                >
                  <span>View Media Platform Case Study</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Typical Engagement', value: '$35k-$120k' },
                  { label: 'Delivery Window', value: '5-10 Weeks' },
                  { label: 'Proof', value: '95 Performance Score at Launch' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-white/10 border border-white/20 px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.14em] text-indigo-100 font-semibold">{item.label}</p>
                    <p className="text-lg font-bold text-white mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Strategic Differentiator */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Architecture-Led WordPress, Not Theme-Led Builds</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                We treat WordPress as a marketing acquisition and content performance system, not a brochure website stack.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Gauge,
                title: 'Performance and Conversion Foundation',
                description: 'Core Web Vitals optimization and UX stability designed to improve engagement and conversion rates.',
                proof: '92+ performance benchmark in a recent enterprise rebuild.'
              },
              {
                icon: Blocks,
                title: 'Marketing Velocity and Editorial Control',
                description: 'Publishing workflows that let content teams launch campaigns without engineering bottlenecks.',
                proof: 'Campaign launch cycle shortened from days to hours.'
              },
              {
                icon: Shield,
                title: 'Enterprise Governance and Security',
                description: 'Security hardening, permissions design, and operational controls that reduce platform risk.',
                proof: 'Governance model aligned to enterprise change management.'
              }
            ].map((focus, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[var(--color-soft-bg)] p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <focus.icon className="w-10 h-10 text-[#4F46E5] mb-4" />
                  <h3 className="text-xl font-semibold mb-3">{focus.title}</h3>
                  <p className="text-[var(--color-text-muted)] mb-4">{focus.description}</p>
                  <p className="inline-flex items-center rounded-full bg-[#4F46E5]/10 border border-[#4F46E5]/20 px-3 py-1 text-xs font-semibold text-[#4338ca]">
                    Proof: {focus.proof}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome Buckets */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">WordPress Outcomes by Business Priority</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Megaphone,
                title: 'Marketing Velocity',
                items: [
                  'Campaign-ready landing framework',
                  'Reusable blocks for rapid publishing',
                  'Content governance by team role'
                ]
              },
              {
                icon: Shield,
                title: 'Security and Compliance',
                items: [
                  'Hardened access and plugin policies',
                  'Patch/update governance workflow',
                  'Audit-aligned operational controls'
                ]
              },
              {
                icon: Layers,
                title: 'Scalable Multi-Site Infrastructure',
                items: [
                  'Multi-brand architecture strategy',
                  'Shared components with local control',
                  'Centralized governance and standards'
                ]
              },
              {
                icon: Rocket,
                title: 'Headless and Omnichannel Publishing',
                items: [
                  'Decoupled front-end architecture',
                  'API-driven content distribution',
                  'Cross-channel publishing workflows'
                ]
              }
            ].map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <service.icon className="w-8 h-8 text-[#4F46E5] mb-4" />
                  <h3 className="text-lg font-semibold mb-3">{service.title}</h3>
                  <ul className="space-y-2">
                    {service.items.map((item, i) => (
                      <li key={i} className="text-sm text-[var(--color-text-muted)] flex items-start">
                        <span className="mr-2 text-[#4F46E5]">-</span>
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

      {/* Performance Benchmarks */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Performance Benchmarks with Business Impact</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                metric: 'Largest Contentful Paint',
                target: '< 2.5s',
                description: 'Faster loading supports stronger search visibility and higher engagement depth.'
              },
              {
                metric: 'First Input Responsiveness',
                target: '< 100ms',
                description: 'Smoother interactions reduce bounce and increase session quality.'
              },
              {
                metric: 'Cumulative Layout Shift',
                target: '< 0.1',
                description: 'Stable layouts improve trust, navigation flow, and conversion consistency.'
              }
            ].map((metric, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[var(--color-soft-bg)] p-6 rounded-xl border border-[var(--color-border)] text-center h-full">
                  <div className="text-4xl font-black text-[#4F46E5] mb-2">{metric.target}</div>
                  <h3 className="text-lg font-semibold mb-2">{metric.metric}</h3>
                  <p className="text-sm text-[var(--color-text-muted)]">{metric.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery and Risk */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Governance-Driven WordPress Delivery</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Delivery includes risk controls, architecture documentation, and operational handoff standards.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 md:p-7">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)] mb-3">
                Risk Mitigation
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  'Change control gates prevent scope drift and late-stage rework.',
                  'Security validation is built into release and pre-launch checks.',
                  'Operational runbooks reduce post-launch dependency and downtime risk.',
                ].map((item) => (
                  <div key={item} className="rounded-xl bg-[var(--color-soft-bg)] border border-[var(--color-border)] px-4 py-4">
                    <p className="text-sm text-[var(--color-text)] leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Industry Fit */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-[var(--color-navy)] mb-4">Industry Use Cases</h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'B2B SaaS: product-led content hubs and conversion funnels',
              'Manufacturing: channel and distributor content infrastructure',
              'Healthcare Tech: compliant content operations and trust pages',
              'Fintech: secure marketing platforms with governance controls',
            ].map((item, index) => (
              <AnimatedSection key={item} delay={index * 0.08}>
                <div className="rounded-xl bg-[var(--color-soft-bg)] border border-[var(--color-border)] p-5 h-full">
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">{item}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-12 text-center text-[var(--color-navy)]">Why Teams Choose Babultech for WordPress Infrastructure</h2>
            <div className="space-y-4">
              {[
                'We architect WordPress around revenue workflows, not theme templates.',
                'Publishing operations are designed for marketing speed and governance control.',
                'Performance and security standards are built in before launch, not patched later.',
                'Headless and multisite decisions are tied to business scale and ownership models.',
                'Post-launch optimization is measured against traffic, engagement, and conversion KPIs.'
              ].map((point, index) => (
                <div key={index} className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-[var(--color-border)]">
                  <CheckCircle2 className="w-6 h-6 text-[#4F46E5] flex-shrink-0 mt-1" />
                  <p className="text-lg text-[var(--color-text)]">{point}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#4F46E5] to-[#4338ca] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Build Your Enterprise WordPress Platform
            </h2>
            <p className="text-xl text-gray-100 mb-4">
              Schedule a WordPress architecture review to define platform scope, performance targets, and operational governance for scalable growth.
            </p>
            <p className="text-base text-indigo-100 font-medium mb-8">30-minute review with delivery path and risk framing.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-[#4F46E5] rounded-lg hover:bg-gray-100 transition-colors no-underline text-lg font-medium"
              >
                <span>Schedule WordPress Architecture Review</span>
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
