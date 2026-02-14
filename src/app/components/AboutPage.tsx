import { Link } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import { Users, Target, Award, Heart, ArrowRight, Mail, Phone, Clock3, CalendarCheck, MessageCircle } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About Babultech</h1>
              <p className="text-xl text-gray-200">
                We're a B2B software agency specializing in Salesforce, custom applications, and high-performance WordPress. We exist to turn software into a competitive advantage for mid-market and enterprise clients.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-[var(--color-text-muted)] mb-3">
                Founder
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)]">
                Leadership Behind the Systems
              </h2>
              <p className="text-base md:text-lg text-[var(--color-text-muted)] max-w-3xl mx-auto mt-4">
                A founder profile designed like a premium feature card, focused on business outcomes and delivery trust.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="rounded-[2rem] overflow-hidden border border-[var(--color-border)] shadow-xl bg-white">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                <div className="lg:col-span-2 p-7 md:p-8 bg-gradient-to-br from-[var(--color-navy)] via-[#1a3a5c] to-[#0e6d83] text-white relative">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,#ffffff_0%,transparent_50%)]" />
                  <div className="relative z-10 h-full flex flex-col">
                    <p className="text-xs tracking-[0.2em] uppercase text-blue-100 font-semibold mb-4">Founder Member Profile</p>
                    <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center text-2xl font-bold">B</div>
                        <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center">
                          <span className="text-xs font-semibold tracking-wider">PLAY</span>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold leading-tight">Babul Khan</h3>
                      <p className="text-blue-100 mt-1">Founder & Principal Solutions Architect</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div className="rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-sm text-blue-100">
                        12+ Years
                      </div>
                      <div className="rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-sm text-blue-100">
                        Enterprise RevOps
                      </div>
                      <div className="rounded-xl bg-white/10 border border-white/20 px-3 py-2 text-sm text-blue-100 col-span-2">
                        Salesforce + Custom Platform Strategy
                      </div>
                    </div>
                    <p className="text-sm text-blue-100 mt-5">
                      "Technology should remove revenue friction, not create new process debt."
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-3 p-7 md:p-10">
                  <p className="text-xs md:text-sm font-semibold tracking-[0.18em] uppercase text-[var(--color-text-muted)] mb-3">
                    Why Babultech Exists
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold text-[var(--color-navy)] leading-tight mb-4">
                    Built to Fix Revenue Systems That Block Scale
                  </h3>
                  <p className="text-[var(--color-text)] text-base md:text-lg leading-relaxed mb-4">
                    After seeing growth teams lose momentum to disconnected CRMs, manual operations, and fragile integrations, Babul built Babultech to deliver one thing: revenue architecture that performs under real enterprise pressure.
                  </p>
                  <p className="text-[var(--color-text)] text-base md:text-lg leading-relaxed mb-8">
                    Today, he leads delivery across Salesforce, custom applications, and CMS platforms with governance-first execution, clear accountability, and measurable business impact.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    {[
                      { value: '50+', label: 'Projects Led' },
                      { value: '18%', label: 'Avg Revenue Lift' },
                      { value: '100%', label: 'On-Time Delivery' },
                    ].map((stat) => (
                      <div key={stat.label} className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-soft-bg)] px-4 py-5 text-center">
                        <div className="text-3xl font-black text-[var(--color-navy)]">{stat.value}</div>
                        <div className="text-sm text-[var(--color-text-muted)] mt-1">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/book-consultation"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--color-consultation)] text-white rounded-xl no-underline font-semibold hover:bg-[#15803d] transition-colors"
                  >
                    Schedule Architecture Review
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
      {/* Mission & Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Drives Us</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Target,
                title: 'Outcome Focused',
                description: 'We measure success by business results, not lines of code or hours billed.'
              },
              {
                icon: Heart,
                title: 'Honest & Transparent',
                description: 'No surprise invoices. No scope creep. Clear commitments and accountability.'
              },
              {
                icon: Users,
                title: 'Partnership Approach',
                description: 'We\'re an extension of your team, not a vendor who disappears after launch.'
              },
              {
                icon: Award,
                title: 'Enterprise Quality',
                description: 'SOC 2 certified, WCAG compliant, and built for scale from day one.'
              }
            ].map((value, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[var(--color-soft-bg)] rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-[var(--color-navy)]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-[var(--color-text-muted)]">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">By the Numbers</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '50+', label: 'Projects Delivered' },
              { value: '18%', label: 'Avg Revenue Lift' },
              { value: '4.9/5', label: 'Client Rating' },
              { value: '100%', label: 'On-Time Delivery' }
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-lg text-center">
                  <div className="text-4xl font-bold text-[var(--color-navy)] mb-2">{stat.value}</div>
                  <div className="text-[var(--color-text-muted)]">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Expertise</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Three focused service lines, each built on years of enterprise experience.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Salesforce',
                description: 'Enterprise CRM implementations, custom integrations, and process automation for complex B2B sales cycles.',
                link: '/services/salesforce'
              },
              {
                title: 'Full-Stack Development',
                description: 'Custom web applications, APIs, and integrations built with modern frameworks and cloud infrastructure.',
                link: '/services/fullstack'
              },
              {
                title: 'WordPress',
                description: 'High-performance marketing sites and content platforms optimized for speed, security, and editorial experience.',
                link: '/services/wordpress'
              }
            ].map((service, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-[var(--color-soft-bg)] p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-[var(--color-text-muted)] mb-4">{service.description}</p>
                  <Link 
                    to={service.link}
                    className="inline-flex items-center text-[var(--color-navy)] hover:underline no-underline font-medium"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Compliance */}
      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trust & Compliance</h2>
              <p className="text-xl text-[var(--color-text-muted)] max-w-3xl mx-auto">
                Enterprise clients need more than technical skills—they need partners who take security, accessibility, and compliance seriously.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'SOC 2 Type II Certified',
                description: 'Annual security audits and compliance with industry-standard security controls.'
              },
              {
                title: 'WCAG 2.2 AA Compliant',
                description: 'All our work meets accessibility standards to serve all users and reduce legal risk.'
              },
              {
                title: 'Transparent Operations',
                description: 'Clear contracts, milestone-based billing, and regular status updates—no surprises.'
              }
            ].map((trust, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <div className="bg-white p-6 rounded-lg border border-[var(--color-border)]">
                  <h3 className="text-lg font-semibold mb-3">{trust.title}</h3>
                  <p className="text-[var(--color-text-muted)]">{trust.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3}>
            <div className="text-center mt-12">
              <Link
                to="/privacy"
                className="inline-flex items-center text-[var(--color-navy)] hover:underline no-underline font-medium text-lg"
              >
                View Privacy & Legal Policies
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Card */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="rounded-3xl border border-[var(--color-border)] bg-white shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-5">
                <div className="lg:col-span-2 bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white p-8 md:p-10">
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-200 mb-3">Need a Fast Start?</p>
                  <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-4">Talk to Our Solution Team</h3>
                  <p className="text-blue-100 text-base leading-relaxed mb-6">
                    Share your goals and we will map the fastest delivery path for your project scope.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-blue-100">
                      <Clock3 className="w-4 h-4" />
                      <span>Typical response in 1 business day</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-blue-100">
                      <CalendarCheck className="w-4 h-4" />
                      <span>30-minute architecture review call</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-blue-100">
                      <MessageCircle className="w-4 h-4" />
                      <span>Direct guidance on timeline and budget</span>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3 p-8 md:p-10">
                  <p className="text-[var(--color-text-muted)] mb-4 font-medium">Prefer to talk first?</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a
                      href="mailto:hello@babultech.com"
                      className="flex items-center justify-center space-x-2 px-6 py-4 border border-[var(--color-border)] rounded-xl hover:border-[var(--color-navy)] transition-colors no-underline text-[var(--color-text)] font-medium"
                    >
                      <Mail className="w-5 h-5" />
                      <span>hello@babultech.com</span>
                    </a>
                    <a
                      href="tel:+1234567890"
                      className="flex items-center justify-center space-x-2 px-6 py-4 border border-[var(--color-border)] rounded-xl hover:border-[var(--color-navy)] transition-colors no-underline text-[var(--color-text)] font-medium"
                    >
                      <Phone className="w-5 h-5" />
                      <span>+1 (234) 567-890</span>
                    </a>
                  </div>
                  <div className="mt-5 rounded-xl bg-[var(--color-soft-bg)] border border-[var(--color-border)] p-4">
                    <p className="text-sm text-[var(--color-text-muted)]">
                      Best for enterprise teams: include current tools, key blockers, and desired launch timeline.
                    </p>
                  </div>
                </div>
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
              Let's Work Together
            </h2>
            <p className="text-xl text-[var(--color-text-muted)] mb-8">
              Whether you need a Salesforce implementation, custom application, or WordPress rebuild, we'd love to hear about your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors no-underline text-lg font-medium"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/book-consultation"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-[var(--color-quote)] text-white rounded-lg hover:bg-[#ea580c] transition-colors no-underline text-lg font-medium"
              >
                <span>Request a Quote</span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}



