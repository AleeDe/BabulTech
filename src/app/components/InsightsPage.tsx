import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import { ArrowRight, BookOpen, Building2, Code, Factory, HeartPulse, TrendingUp } from 'lucide-react';

export function InsightsPage() {
  const featuredInsight = {
    title: 'The Real Reason Salesforce Projects Fail: Architecture, Not Adoption',
    excerpt:
      'Most teams focus on user training when the core issue is platform design. This breakdown shows how to align data, automation, and governance before rollout.',
    category: 'Revenue Architecture',
    readTime: '12 min read',
    date: 'Feb 12, 2026',
    author: {
      name: 'Avery Patel',
      role: 'Lead Revenue Architect',
      linkedin: 'https://www.linkedin.com'
    }
  };

  const articles = [
    {
      title: 'Why 70% of Salesforce Implementations Underperform - And How to Fix Yours',
      excerpt:
        'A practical remediation model for pipeline design, attribution logic, and sales process instrumentation in complex B2B environments.',
      category: 'Salesforce',
      readTime: '8 min read',
      date: 'Feb 10, 2026',
      author: {
        name: 'Noah Kim',
        role: 'Salesforce Solution Lead',
        linkedin: 'https://www.linkedin.com'
      }
    },
    {
      title: 'Technical Debt in Revenue Platforms: The Hidden Tax on Growth',
      excerpt:
        'How brittle integrations and duplicated business logic drive slower GTM execution, with a phased cleanup framework.',
      category: 'Platform Engineering',
      readTime: '6 min read',
      date: 'Feb 5, 2026',
      author: {
        name: 'Maya Rodriguez',
        role: 'Principal Platform Engineer',
        linkedin: 'https://www.linkedin.com'
      }
    },
    {
      title: 'Marketing Infrastructure at Scale: Why Performance Is a Revenue Constraint',
      excerpt:
        'Beyond Core Web Vitals: how data architecture, content workflows, and operational standards affect conversion and CAC efficiency.',
      category: 'Marketing Infrastructure',
      readTime: '10 min read',
      date: 'Jan 28, 2026',
      author: {
        name: 'Liam Chen',
        role: 'Head of Web Systems',
        linkedin: 'https://www.linkedin.com'
      }
    }
  ];

  const pointOfView = [
    'Most CRM failures are architectural, not technical.',
    'Revenue systems should be governed with the same rigor as financial systems.',
    'Marketing infrastructure should be treated as production software.',
    'Pipeline visibility is a systems design outcome, not a reporting exercise.'
  ];

  return (
    <div className="min-h-screen pt-20">
      <section className="bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl">
              <p className="text-sm uppercase tracking-[0.2em] text-gray-300 mb-4">Insights</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Revenue Systems Insights</h1>
              <p className="text-xl text-gray-200 mb-8">
                Field-tested insights on Salesforce, revenue architecture, and scalable platform engineering - written by practitioners, not marketers.
              </p>
              <div className="inline-flex items-center rounded-full border border-white/30 px-4 py-2 text-sm font-medium">
                Trusted by 50+ mid-market teams
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mb-8">
              <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-navy)] mb-2">Featured Insight</p>
              <h2 className="text-3xl md:text-4xl font-bold">Where Revenue Infrastructure Gets Real</h2>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <article className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] p-8 rounded-2xl">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="px-3 py-1 bg-[var(--color-navy)] text-white text-xs font-medium rounded-full">
                  {featuredInsight.category}
                </span>
                <span className="text-sm text-[var(--color-text-muted)]">{featuredInsight.readTime}</span>
                <span className="text-sm text-[var(--color-text-muted)]">{featuredInsight.date}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-semibold mb-3">{featuredInsight.title}</h3>
              <p className="text-[var(--color-text-muted)] mb-5 text-lg">{featuredInsight.excerpt}</p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[var(--color-text-muted)]">
                  By <span className="font-semibold text-[var(--color-text)]">{featuredInsight.author.name}</span>, {featuredInsight.author.role}
                </p>
                <a
                  href={featuredInsight.author.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm font-medium text-[var(--color-navy)] hover:underline"
                >
                  View Author on LinkedIn
                </a>
              </div>
            </article>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-3">Latest Perspectives</h2>
              <p className="text-[var(--color-text-muted)]">Clear positions on architecture, governance, and execution across modern revenue stacks.</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <article className="bg-[var(--color-soft-bg)] p-6 rounded-lg hover:shadow-lg transition-shadow h-full">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="px-3 py-1 bg-[var(--color-navy)] text-white text-xs font-medium rounded-full">
                      {article.category}
                    </span>
                    <span className="text-sm text-[var(--color-text-muted)]">{article.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{article.title}</h3>
                  <p className="text-[var(--color-text-muted)] mb-4">{article.excerpt}</p>
                  <p className="text-sm text-[var(--color-text-muted)] mb-5">{article.date}</p>
                  <p className="text-sm text-[var(--color-text-muted)] mb-4">
                    By <span className="font-semibold text-[var(--color-text)]">{article.author.name}</span>, {article.author.role}
                  </p>
                  <div className="flex items-center justify-between">
                    <button className="text-[var(--color-navy)] hover:underline font-medium">Read Insight</button>
                    <a
                      href={article.author.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-medium text-[var(--color-navy)] hover:underline"
                    >
                      LinkedIn
                    </a>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Point of View</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pointOfView.map((statement, index) => (
              <AnimatedSection key={statement} delay={index * 0.08}>
                <div className="bg-white border border-[var(--color-border)] rounded-lg p-6">
                  <p className="text-lg font-medium">{statement}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Browse by Topic</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Salesforce Revenue Strategy',
                description: 'Platform design, lifecycle governance, and pipeline system architecture.',
                count: 12
              },
              {
                icon: Code,
                title: 'Revenue Platform Engineering',
                description: 'Integration patterns, system reliability, and maintainable delivery standards.',
                count: 18
              },
              {
                icon: BookOpen,
                title: 'Marketing Infrastructure & Performance',
                description: 'High-velocity content systems, performance engineering, and conversion operations.',
                count: 9
              }
            ].map((category, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-lg border border-[var(--color-border)] text-center">
                  <category.icon className="w-12 h-12 text-[var(--color-navy)] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                  <p className="text-[var(--color-text-muted)] mb-4">{category.description}</p>
                  <span className="text-sm text-[var(--color-text-muted)]">{category.count} articles</span>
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
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Industry-Specific Insights</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Factory,
                title: 'Manufacturing',
                description: 'Order-to-cash visibility, dealer workflows, and complex pricing architecture.'
              },
              {
                icon: Building2,
                title: 'B2B SaaS',
                description: 'Lifecycle automation, product-led signals, and forecast-grade revenue data.'
              },
              {
                icon: HeartPulse,
                title: 'Healthcare Tech',
                description: 'Compliance-aware process design and scalable patient-provider revenue operations.'
              }
            ].map((industry, index) => (
              <AnimatedSection key={industry.title} delay={index * 0.1}>
                <div className="bg-white border border-[var(--color-border)] rounded-lg p-6 text-center h-full">
                  <industry.icon className="w-12 h-12 text-[var(--color-navy)] mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{industry.title}</h3>
                  <p className="text-[var(--color-text-muted)]">{industry.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <blockquote className="text-center bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-2xl p-8">
              <p className="text-xl mb-4">
                "Their point of view changed how we run revenue operations. We stopped treating CRM as a tool and started treating it as core infrastructure."
              </p>
              <footer className="text-sm text-[var(--color-text-muted)]">VP Revenue Operations, Mid-market SaaS Client</footer>
            </blockquote>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Discuss Your Revenue Architecture Challenge</h2>
            <p className="text-xl text-[var(--color-text-muted)] mb-8">
              Schedule an architecture review to diagnose bottlenecks across CRM, integration, and marketing infrastructure.
            </p>
            <Link
              to="/book-consultation"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors no-underline text-lg font-medium"
            >
              <span>Schedule Architecture Review</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
