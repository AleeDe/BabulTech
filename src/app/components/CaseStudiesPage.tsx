import { Link } from 'react-router-dom';
import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { CaseStudyCard } from './CaseStudyCard';
import { ArrowRight } from 'lucide-react';

export function CaseStudiesPage() {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const caseStudies = [
    {
      id: 'salesforce-manufacturing',
      client: 'Mid-Market Manufacturing Company',
      title: 'Salesforce Revenue Architecture for Complex B2B Sales',
      problem: 'Manual quote processes taking 5-7 days, low pipeline visibility, and sales teams spending 40% of time on admin work.',
      services: ['Salesforce'],
      transformationType: 'Revenue Operations Modernization',
      testimonial: 'We are closing deals faster and forecasting with real confidence.',
      metrics: [
        { value: '75%', label: 'Faster Quotes' },
        { value: '3 Days', label: 'Live Without Workflow Disruption' },
        { value: '18%', label: 'Revenue Growth' }
      ],
      imageUrl: 'https://images.unsplash.com/photo-1770200395451-58bbe896a57b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDc4NjA5OXww&ixlib=rb-4.1.0&q=80&w=1080',
      accentColor: '#1B66E3',
      tags: ['salesforce', 'revops']
    },
    {
      id: 'healthcare-portal',
      client: 'Healthcare Services Provider',
      title: 'Custom Revenue Platform for Patient Access and Scheduling',
      problem: 'Legacy system caused booking delays, poor mobile UX, and disconnected workflows across patient intake and scheduling.',
      services: ['Full-Stack'],
      transformationType: 'Custom Revenue Platforms',
      testimonial: 'Mobile bookings became effortless and operational load dropped immediately.',
      metrics: [
        { value: '92%', label: 'User Satisfaction' },
        { value: '10 Weeks', label: 'Time to Launch' },
        { value: '45%', label: 'Appointment Conversion Lift' }
      ],
      imageUrl: 'https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9uJTIwbWVldGluZ3xlbnwxfHx8fDE3NzA3ODUwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
      accentColor: '#0E9384',
      tags: ['fullstack', 'platform']
    },
    {
      id: 'media-platform',
      client: 'Digital Media Publisher',
      title: 'WordPress Marketing Infrastructure Rebuild',
      problem: 'Slow page performance and complex editorial workflows were reducing SEO momentum and content conversion impact.',
      services: ['WordPress'],
      transformationType: 'Marketing Infrastructure Optimization',
      testimonial: 'Engagement improved fast and our content team shipped campaigns much faster.',
      metrics: [
        { value: '35%', label: 'Content Engagement Lift' },
        { value: '22%', label: 'Organic Traffic Growth' },
        { value: '2.1s', label: 'Load Time' }
      ],
      imageUrl: 'https://images.unsplash.com/photo-1649698145660-d30f91023b52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nJTIwc2NyZWVufGVufDF8fHx8MTc3MDg5NzY3M3ww&ixlib=rb-4.1.0&q=80&w=1080',
      accentColor: '#4F46E5',
      tags: ['wordpress', 'marketing']
    }
  ];

  const filters = [
    { id: 'all', label: 'All Transformations' },
    { id: 'revops', label: 'Revenue Ops Modernization' },
    { id: 'platform', label: 'Custom Revenue Platforms' },
    { id: 'marketing', label: 'Marketing Infrastructure Optimization' },
    { id: 'salesforce', label: 'Salesforce' },
    { id: 'fullstack', label: 'Full-Stack' },
    { id: 'wordpress', label: 'WordPress' },
  ];

  const filteredCases = selectedFilter === 'all'
    ? caseStudies
    : caseStudies.filter((cs) => cs.tags.includes(selectedFilter));

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-blue-200 mb-4">Case Studies</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Revenue Systems Modernized. Measurable Impact Delivered.</h1>
              <p className="text-xl text-gray-200 mb-8">
                How we transformed revenue infrastructure for mid-market and enterprise teams across Salesforce, custom platforms, and WordPress ecosystems.
              </p>
              <p className="text-sm md:text-base text-blue-100">
                Across 50+ engagements in B2B SaaS, Manufacturing, and Healthcare Tech.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
              {[
                { value: '18%', label: 'Avg Revenue Lift' },
                { value: '75%', label: 'Avg Time Savings' },
                { value: '92%', label: 'Avg User Satisfaction' }
              ].map((stat) => (
                <div key={stat.label} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                  <div className="text-4xl font-black mb-2">{stat.value}</div>
                  <div className="text-gray-200 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Logos */}
      <section className="py-12 bg-white border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-center text-sm md:text-base text-[var(--color-text-muted)] mb-6">
              Trusted by growth and operations teams across regulated and high-scale environments.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
              {['Manufacturing Group', 'HealthOps Network', 'SaaS Scale Co.', 'MediaWorks', 'FinCore Systems'].map((logo) => (
                <div key={logo} className="rounded-xl border border-[var(--color-border)] bg-[var(--color-soft-bg)] px-3 py-3 text-center text-xs md:text-sm font-semibold text-[var(--color-navy)]">
                  {logo}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters and Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-wrap gap-3 mb-12 justify-center">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-5 py-2 rounded-full font-medium transition-all ${
                    selectedFilter === filter.id
                      ? 'bg-[var(--color-navy)] text-white shadow-md'
                      : 'bg-[var(--color-soft-bg)] text-[var(--color-text)] hover:bg-gray-300'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseStudy, index) => (
              <AnimatedSection key={caseStudy.id} delay={index * 0.1}>
                <CaseStudyCard {...caseStudy} />
              </AnimatedSection>
            ))}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-[var(--color-text-muted)]">
                No case studies found for this filter.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Model */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Governance-First Revenue Modernization Model</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Every successful transformation follows a single operating model with risk visibility and measurable outcomes.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Audit', desc: 'Map current systems, blockers, and KPI baselines' },
              { step: '2', title: 'Architecture', desc: 'Design target-state workflows and control points' },
              { step: '3', title: 'Build', desc: 'Ship in milestone phases with governance checkpoints' },
              { step: '4', title: 'Optimize', desc: 'Track adoption and business impact post-launch' }
            ].map((phase, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-xl border border-[var(--color-border)] h-full">
                  <div className="w-12 h-12 bg-[var(--color-navy)] text-white rounded-full flex items-center justify-center font-bold text-xl mb-4">
                    {phase.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                  <p className="text-[var(--color-text-muted)]">{phase.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.2}>
            <div className="text-center mt-10">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-[var(--color-navy)] font-semibold no-underline hover:underline"
              >
                Explore Service Frameworks
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Architect Your Revenue Transformation
            </h2>
            <p className="text-xl text-[var(--color-text-muted)] mb-8">
              Schedule an architecture review to evaluate your current revenue systems and define the highest-impact modernization path.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors no-underline text-lg font-medium"
              >
                <span>Schedule Architecture Review</span>
              </Link>
              <Link
                to="/case-studies/salesforce-manufacturing"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[var(--color-quote)] text-white rounded-lg hover:bg-[#ea580c] transition-colors no-underline text-lg font-medium"
              >
                <span>View Featured Transformation</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
