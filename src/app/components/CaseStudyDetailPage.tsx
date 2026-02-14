import { Link, useParams } from 'react-router-dom';
import { AnimatedSection } from './AnimatedSection';
import { ArrowLeft, CheckCircle2, Clock, Users, ArrowRight } from 'lucide-react';

type Phase = {
  title: string;
  duration: string;
  strategicInsight: string;
  activities: string[];
};

type Metric = {
  value: string;
  label: string;
  description: string;
};

type CaseStudy = {
  client: string;
  title: string;
  service: string;
  industry: string;
  engagementRange: string;
  deliveryWindow: string;
  accentColor: string;
  executiveSummary: { situation: string; intervention: string; impact: string };
  beforeAfter: { before: string[]; after: string[] };
  challenge: { text: string; painPoints: string[] };
  approach: { text: string; phases: Phase[] };
  deliverables: string[];
  results: {
    metrics: Metric[];
    attribution: string;
    testimonial: { quote: string; author: string; company: string };
  };
  risks: Array<{ risk: string; mitigation: string }>;
  longTermImpact: string[];
  imageUrl?: string;
};

const caseStudiesData: Record<string, CaseStudy> = {
  'salesforce-manufacturing': {
    client: 'Mid-Market Manufacturing Company',
    title: 'Re-Architecting Salesforce for Complex B2B Manufacturing Sales',
    service: 'Salesforce Revenue Architecture',
    industry: 'Manufacturing',
    engagementRange: '$60k-$120k',
    deliveryWindow: '10 weeks',
    accentColor: '#1B66E3',
    executiveSummary: {
      situation: 'A mid-market manufacturer was losing deals due to slow quoting and weak forecasting visibility.',
      intervention: 'We re-architected Salesforce around quote-to-cash workflows, governance controls, and executive reporting.',
      impact: 'Quote time dropped from 5-7 days to 1.5 days, forecast confidence improved, and revenue grew 18% in 12 months.'
    },
    beforeAfter: {
      before: [
        '5-7 day quote cycle with manual approvals',
        'Spreadsheet-based forecasting with limited executive visibility',
        'Sales reps spending 40% of time on admin tasks'
      ],
      after: [
        '1.5 day quote cycle via automated approval engine',
        'Real-time executive dashboards for forecast and deal risk',
        'Sales team focused on selling, not process rework'
      ]
    },
    challenge: {
      text: 'A manufacturing company with a 15-person sales team was losing momentum against faster competitors. Quote-to-cash averaged 5-7 days due to spreadsheet pricing and email approvals. Sales reps spent 40% of their time on admin tasks.',
      painPoints: [
        'High administrative burden across sales operations',
        'Manual quote errors and version conflicts',
        'Low forecast confidence for leadership decisions',
        'Deal velocity lag versus competitors'
      ]
    },
    approach: {
      text: 'We executed a governance-first Salesforce modernization in phased milestones to reduce risk while delivering quick operational wins.',
      phases: [
        {
          title: 'Phase 1: Discovery, Data Mapping, and Migration Controls',
          duration: '2 weeks',
          strategicInsight: 'Data governance was prioritized before automation to avoid scaling legacy data errors.',
          activities: [
            'Mapped end-to-end revenue workflows',
            'Defined migration validation controls',
            'Designed object model for manufacturing SKUs'
          ]
        },
        {
          title: 'Phase 2: Quote Automation Architecture',
          duration: '4 weeks',
          strategicInsight: 'Pricing and approvals were designed modularly to support 200+ SKU logic without performance degradation.',
          activities: [
            'Built automated pricing and discount logic',
            'Implemented tiered approval pathways',
            'Integrated quote generation with e-signature flow'
          ]
        },
        {
          title: 'Phase 3: Forecasting and Executive Visibility',
          duration: '3 weeks',
          strategicInsight: 'Pipeline governance was tied to KPI dashboards for real-time executive decisions.',
          activities: [
            'Standardized stage criteria and probability models',
            'Delivered executive dashboards for forecast and risk',
            'Configured at-risk opportunity alerts'
          ]
        },
        {
          title: 'Phase 4: Adoption and Controlled Go-Live',
          duration: '1 week',
          strategicInsight: 'Adoption was treated as a governance KPI with role-based enablement from day one.',
          activities: [
            'Delivered role-based enablement',
            'Executed controlled go-live protocol',
            'Launched post-go-live optimization backlog'
          ]
        }
      ]
    },
    deliverables: [
      'Revenue-aligned Salesforce architecture for quote and opportunity workflows',
      'Automated pricing and approval engine across 200+ SKU configurations',
      'Executive KPI dashboards for forecasting and pipeline risk',
      'Integrated quote-to-signature flow with DocuSign',
      'Governance playbooks and role-based enablement assets'
    ],
    results: {
      metrics: [
        { value: '75%', label: 'Faster Quote Generation (5-7 days -> 1.5 days)', description: 'Quote cycle reduction through automated workflow governance.' },
        { value: '3 Days', label: 'Go-Live Window', description: 'Production deployment completed without workflow disruption.' },
        { value: '18%', label: 'Revenue Growth', description: 'Measured within 12 months post-implementation.' },
        { value: '92%', label: 'User Adoption', description: 'Achieved within 60 days with role-based enablement.' }
      ],
      attribution: 'Results tracked across sales and operations KPIs during the first 12 months after go-live.',
      testimonial: {
        quote: 'Babultech did not just implement Salesforce. They redesigned our revenue system so we could move faster and forecast with control.',
        author: 'VP of Sales',
        company: 'Manufacturing Client'
      }
    },
    risks: [
      {
        risk: 'Data migration integrity risk',
        mitigation: 'Executed 3 controlled sandbox migrations with validation protocols prior to production cutover.'
      },
      {
        risk: 'Low user adoption risk',
        mitigation: 'Embedded frontline users in design checkpoints and aligned workflows to operating behavior.'
      },
      {
        risk: 'ERP synchronization dependency risk',
        mitigation: 'Implemented monitored middleware sync with reconciliation and fallback handling.'
      }
    ],
    longTermImpact: [
      'Forecast reviews now run on real-time dashboards instead of static spreadsheets.',
      'Approval governance is consistent across deal tiers.',
      'Revenue operations scale without proportional admin overhead growth.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1770200395451-58bbe896a57b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWNobm9sb2d5JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MDc4NjA5OXww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  'healthcare-portal': {
    client: 'Healthcare Services Provider',
    title: 'Custom Revenue Platform for Patient Access and Scheduling',
    service: 'Custom Revenue Platforms',
    industry: 'Healthcare Tech',
    engagementRange: '$50k-$110k',
    deliveryWindow: '10 weeks',
    accentColor: '#0E9384',
    executiveSummary: {
      situation: 'A provider needed digital scheduling to reduce call-center bottlenecks and improve patient access.',
      intervention: 'We built a secure platform with EMR integration and compliance-aware governance controls.',
      impact: 'Bookings increased 45%, satisfaction reached 92%, and launch completed in 10 weeks.'
    },
    beforeAfter: {
      before: ['Phone-based scheduling bottlenecks', '15% mobile bounce rate from weak UX', 'Duplicate entry caused by poor EMR integration'],
      after: ['Real-time self-service booking experience', '3% mobile bounce rate post-optimization', 'Bi-directional EMR sync with reduced rework']
    },
    challenge: {
      text: 'A regional healthcare provider relied on a legacy system that forced patients into manual scheduling paths. Mobile UX and integration gaps created friction for both patients and staff.',
      painPoints: ['Call-center heavy appointment scheduling', 'Poor mobile usability and bounce', 'Data duplication across systems', 'Compliance and accessibility pressure']
    },
    approach: {
      text: 'We delivered a phased platform modernization with compliance-first architecture and milestone governance.',
      phases: [
        {
          title: 'Phase 1: Architecture and Compliance Framing',
          duration: '2 weeks',
          strategicInsight: 'Compliance controls were embedded into architecture decisions before feature delivery.',
          activities: ['Aligned security and compliance requirements', 'Defined EMR integration reliability model', 'Validated mobile-first UX architecture']
        },
        {
          title: 'Phase 2: Core Platform Build',
          duration: '6 weeks',
          strategicInsight: 'Highest-friction workflows were prioritized to deliver immediate operational relief.',
          activities: ['Implemented authentication and patient account flows', 'Built real-time appointment availability engine', 'Delivered bidirectional EMR sync']
        },
        {
          title: 'Phase 3: Stabilization and Optimization',
          duration: '2 weeks',
          strategicInsight: 'Launch readiness focused on continuity, not just feature completion.',
          activities: ['Shipped secure messaging and billing workflows', 'Completed accessibility remediation and validation', 'Set up production monitoring and incident pathways']
        }
      ]
    },
    deliverables: [
      'Patient access platform with secure scheduling workflows',
      'Real-time appointment and profile management system',
      'Compliance-aware messaging and payment capabilities',
      'EMR integration with operational monitoring controls'
    ],
    results: {
      metrics: [
        { value: '92%', label: 'User Satisfaction', description: 'Measured through post-launch patient surveys.' },
        { value: '10 Weeks', label: 'Time to Launch', description: 'From kickoff to production with staged validation.' },
        { value: '45%', label: 'Appointment Conversion Lift', description: 'Higher booking completion via digital workflows.' },
        { value: '3%', label: 'Mobile Bounce Rate', description: 'Reduced from 15% after UX and performance improvements.' }
      ],
      attribution: 'Metrics tracked in patient access and operational dashboards during the first 90 days post-launch.',
      testimonial: {
        quote: 'The platform reduced scheduling friction immediately and gave our team a workflow that can actually scale.',
        author: 'Director of Patient Experience',
        company: 'Healthcare Provider'
      }
    },
    risks: [
      { risk: 'Regulatory and data handling risk', mitigation: 'Validated architecture through independent security review before production release.' },
      { risk: 'EMR dependency downtime risk', mitigation: 'Implemented resilient sync controls with caching and graceful degradation strategy.' }
    ],
    longTermImpact: [
      'Patient access teams spend less time on manual coordination.',
      'Digital intake supports higher volume without staffing spikes.',
      'Platform architecture supports future workflow expansion with compliance controls.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1739298061707-cefee19941b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9uJTIwbWVldGluZ3xlbnwxfHx8fDE3NzA3ODUwOTl8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  'media-platform': {
    client: 'Digital Media Publisher',
    title: 'WordPress Marketing Infrastructure Optimization for Scale',
    service: 'Marketing Infrastructure Optimization',
    industry: 'Digital Media',
    engagementRange: '$35k-$90k',
    deliveryWindow: '8 weeks',
    accentColor: '#4F46E5',
    executiveSummary: {
      situation: 'A publisher with 500k monthly visitors was losing SEO momentum and editorial velocity on a slow platform.',
      intervention: 'We rebuilt WordPress with performance-led architecture and campaign-ready editorial workflows.',
      impact: 'Engagement increased 35%, organic traffic grew 22%, and load time dropped from 8.3s to 2.1s.'
    },
    beforeAfter: {
      before: ['8.3s average load time', 'Lighthouse scores in red zones', 'Editorial team blocked by slow publishing workflow'],
      after: ['2.1s load time with stable rendering', '95 performance benchmark post-rebuild', 'Faster campaign publishing with custom block workflows']
    },
    challenge: {
      text: 'The platform struggled with poor Core Web Vitals, heavy templates, and editorial friction, causing search and engagement underperformance.',
      painPoints: ['Speed issues reduced reader retention', 'Weak technical SEO due to performance debt', 'Inefficient editorial authoring workflows', 'Campaign timelines delayed by tooling friction']
    },
    approach: {
      text: 'We executed a performance-first rebuild with publishing governance and workflow simplification at the core.',
      phases: [
        {
          title: 'Phase 1: Performance and Architecture Audit',
          duration: '1 week',
          strategicInsight: 'High-impact bottlenecks were prioritized first for fastest recovery of search and engagement performance.',
          activities: ['Audited rendering, query, and asset bottlenecks', 'Defined caching and delivery architecture roadmap', 'Prioritized optimization sequence by business impact']
        },
        {
          title: 'Phase 2: Platform Rebuild and Hardening',
          duration: '4 weeks',
          strategicInsight: 'Theme and component decisions were made for long-term performance governance, not short-term visual convenience.',
          activities: ['Rebuilt lightweight theme and component architecture', 'Implemented image pipeline and lazy-loading controls', 'Deployed CDN and cache policy governance']
        },
        {
          title: 'Phase 3: Editorial Workflow Modernization',
          duration: '3 weeks',
          strategicInsight: 'Workflow simplification was aligned to campaign velocity and cross-team content consistency.',
          activities: ['Created custom Gutenberg blocks and templates', 'Automated repeatable publishing workflows', 'Enabled editorial team with role-based training model']
        }
      ]
    },
    deliverables: [
      'High-performance WordPress platform with measurable speed gains',
      'Optimized asset pipeline and delivery architecture',
      'Editorial tooling upgrades for faster campaign publishing',
      'Performance monitoring model for ongoing governance'
    ],
    results: {
      metrics: [
        { value: '35%', label: 'Content Engagement Lift', description: 'Higher time-on-site and deeper content interaction.' },
        { value: '22%', label: 'Organic Traffic Growth', description: 'SEO gains following architecture and speed improvements.' },
        { value: '2.1s', label: 'Load Time', description: 'Reduced from 8.3s after platform rebuild.' },
        { value: '95', label: 'Performance Benchmark', description: 'Sustained score with operational controls in place.' }
      ],
      attribution: 'Impact measured through analytics and performance dashboards in the first quarter post-launch.',
      testimonial: {
        quote: 'The platform now performs like an enterprise publishing system, and our team ships faster with less operational drag.',
        author: 'Managing Editor',
        company: 'Media Publisher'
      }
    },
    risks: [
      { risk: 'Content migration continuity risk', mitigation: 'Executed staged migration waves with automated validation prior to final cutover.' },
      { risk: 'Editorial adoption risk', mitigation: 'Introduced simplified block system and role-based enablement for rapid adoption.' }
    ],
    longTermImpact: [
      'Content teams now launch campaigns with predictable publishing SLAs.',
      'Performance governance supports sustained SEO growth.',
      'Platform foundation supports expansion without full rebuild dependency.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1649698145660-d30f91023b52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwY29kaW5nJTIwc2NyZWVufGVufDF8fHx8MTc3MDg5NzY3M3ww&ixlib=rb-4.1.0&q=80&w=1080'
  }
};

export function CaseStudyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const caseStudy = id ? caseStudiesData[id] : null;

  if (!caseStudy) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Case Study Not Found</h1>
          <Link to="/case-studies" className="inline-flex items-center gap-2 text-[var(--color-navy)] hover:underline no-underline">
            <ArrowLeft className="w-4 h-4" />
            Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  const totalWeeks = caseStudy.approach.phases.reduce((acc, p) => {
    const weeks = parseInt(p.duration, 10);
    return acc + (Number.isNaN(weeks) ? 0 : weeks);
  }, 0);

  return (
    <div className="min-h-screen pt-20">
      <section className="py-12 bg-[var(--color-soft-bg)] border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Link to="/case-studies" className="inline-flex items-center text-[var(--color-navy)] hover:underline mb-6 no-underline">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Case Studies
            </Link>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <span className="inline-block px-3 py-1 rounded-full text-white text-sm font-medium mb-4" style={{ backgroundColor: caseStudy.accentColor }}>
                  {caseStudy.service}
                </span>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{caseStudy.title}</h1>
                <p className="text-xl text-[var(--color-text-muted)]">{caseStudy.client}</p>
              </div>
              <div className="bg-white p-6 rounded-lg border border-[var(--color-border)]">
                <h3 className="font-semibold mb-4">Project Overview</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-[var(--color-text-muted)]" />
                    <span className="text-[var(--color-text-muted)]">{caseStudy.deliveryWindow} delivery window ({totalWeeks} planned weeks)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-[var(--color-text-muted)]" />
                    <span className="text-[var(--color-text-muted)]">{caseStudy.industry} | {caseStudy.service}</span>
                  </div>
                  <div className="text-[var(--color-text-muted)]">Typical engagement: {caseStudy.engagementRange}</div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {caseStudy.imageUrl && (
        <section className="w-full h-96 bg-gray-200">
          <img src={caseStudy.imageUrl} alt={caseStudy.title} className="w-full h-full object-cover" />
        </section>
      )}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <AnimatedSection>
                <h2 className="text-3xl font-bold mb-6">Executive Summary</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-lg p-5"><p className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--color-text-muted)] mb-2">Situation</p><p className="text-[var(--color-text)]">{caseStudy.executiveSummary.situation}</p></div>
                  <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-lg p-5"><p className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--color-text-muted)] mb-2">Intervention</p><p className="text-[var(--color-text)]">{caseStudy.executiveSummary.intervention}</p></div>
                  <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-lg p-5"><p className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--color-text-muted)] mb-2">Impact</p><p className="text-[var(--color-text)]">{caseStudy.executiveSummary.impact}</p></div>
                </div>
              </AnimatedSection>

              <AnimatedSection>
                <h2 className="text-3xl font-bold mb-6">Before vs After Snapshot</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[#fff5f5] border border-red-200 rounded-lg p-6"><h3 className="text-lg font-semibold text-red-700 mb-4">Before</h3><ul className="space-y-2">{caseStudy.beforeAfter.before.map((item, index) => (<li key={index} className="flex items-start"><span className="mr-2 text-red-600">-</span><span className="text-[var(--color-text)]">{item}</span></li>))}</ul></div>
                  <div className="bg-[#f0fff4] border border-green-200 rounded-lg p-6"><h3 className="text-lg font-semibold text-green-700 mb-4">After</h3><ul className="space-y-2">{caseStudy.beforeAfter.after.map((item, index) => (<li key={index} className="flex items-start"><span className="mr-2 text-green-600">-</span><span className="text-[var(--color-text)]">{item}</span></li>))}</ul></div>
                </div>
              </AnimatedSection>

              <AnimatedSection>
                <h2 className="text-3xl font-bold mb-6">Business Context and Challenge</h2>
                <p className="text-lg text-[var(--color-text-muted)] mb-6">{caseStudy.challenge.text}</p>
                <div className="bg-[var(--color-soft-bg)] p-6 rounded-lg border border-[var(--color-border)]"><h3 className="font-semibold mb-4">Key Pain Points</h3><ul className="space-y-2">{caseStudy.challenge.painPoints.map((point, index) => (<li key={index} className="flex items-start"><span className="mr-2" style={{ color: caseStudy.accentColor }}>•</span><span className="text-[var(--color-text-muted)]">{point}</span></li>))}</ul></div>
              </AnimatedSection>

              <AnimatedSection>
                <h2 className="text-3xl font-bold mb-6">Governance-First Delivery Approach</h2>
                <p className="text-lg text-[var(--color-text-muted)] mb-6">{caseStudy.approach.text}</p>
                <div className="space-y-6">{caseStudy.approach.phases.map((phase, index) => (<div key={index} className="bg-white border border-[var(--color-border)] rounded-lg p-6"><div className="flex items-start justify-between mb-3 gap-3"><h3 className="text-lg font-semibold">{phase.title}</h3><span className="text-sm text-[var(--color-text-muted)] bg-[var(--color-soft-bg)] px-3 py-1 rounded-full whitespace-nowrap">{phase.duration}</span></div><div className="rounded-lg bg-[var(--color-soft-bg)] border border-[var(--color-border)] px-4 py-3 mb-4"><p className="text-sm"><strong>Strategic decision:</strong> {phase.strategicInsight}</p></div><ul className="space-y-2">{phase.activities.map((activity, i) => (<li key={i} className="flex items-start text-sm"><CheckCircle2 className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" style={{ color: caseStudy.accentColor }} /><span className="text-[var(--color-text-muted)]">{activity}</span></li>))}</ul></div>))}</div>
              </AnimatedSection>

              <AnimatedSection>
                <h2 className="text-3xl font-bold mb-6">What We Delivered</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{caseStudy.deliverables.map((item, index) => (<div key={index} className="flex items-start space-x-3 bg-[var(--color-soft-bg)] border border-[var(--color-border)] p-4 rounded-lg"><CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: caseStudy.accentColor }} /><span className="text-[var(--color-text)]">{item}</span></div>))}</div>
              </AnimatedSection>

              <AnimatedSection>
                <h2 className="text-3xl font-bold mb-6">Risk Factors and Mitigation</h2>
                <div className="space-y-4">{caseStudy.risks.map((item, index) => (<div key={index} className="bg-white border border-[var(--color-border)] rounded-lg p-6"><h3 className="font-semibold mb-2">Risk: {item.risk}</h3><p className="text-[var(--color-text-muted)]"><strong>Mitigation:</strong> {item.mitigation}</p></div>))}</div>
              </AnimatedSection>

              <AnimatedSection>
                <h2 className="text-3xl font-bold mb-6">Long-Term Impact</h2>
                <div className="bg-[var(--color-soft-bg)] border border-[var(--color-border)] rounded-lg p-6"><ul className="space-y-2">{caseStudy.longTermImpact.map((item, index) => (<li key={index} className="flex items-start"><span className="mr-2" style={{ color: caseStudy.accentColor }}>•</span><span className="text-[var(--color-text)]">{item}</span></li>))}</ul></div>
              </AnimatedSection>
            </div>

            <div className="space-y-8">
              <AnimatedSection delay={0.2}>
                <div className="bg-white border border-[var(--color-border)] rounded-lg p-6 sticky top-24">
                  <h3 className="text-2xl font-bold mb-6">Results</h3>
                  <div className="space-y-6">{caseStudy.results.metrics.map((metric, index) => (<div key={index} className="pb-6 border-b border-[var(--color-border)] last:border-0 last:pb-0"><div className="text-3xl font-bold mb-1" style={{ color: caseStudy.accentColor }}>{metric.value}</div><div className="font-semibold mb-2">{metric.label}</div><div className="text-sm text-[var(--color-text-muted)]">{metric.description}</div></div>))}</div>
                  <div className="mt-6 rounded-lg bg-[var(--color-soft-bg)] border border-[var(--color-border)] px-4 py-3"><p className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--color-text-muted)] mb-1">Attribution Context</p><p className="text-sm text-[var(--color-text)]">{caseStudy.results.attribution}</p></div>
                  <div className="mt-8 pt-8 border-t border-[var(--color-border)]"><p className="text-[var(--color-text)] italic mb-4">"{caseStudy.results.testimonial.quote}"</p><div className="text-sm text-[var(--color-text-muted)]"><div className="font-semibold">{caseStudy.results.testimonial.author}</div><div>{caseStudy.results.testimonial.company}</div></div></div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[var(--color-soft-bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Evaluate Your Revenue Architecture</h2>
            <p className="text-xl text-[var(--color-text-muted)] mb-8">Schedule an architecture review to assess your current systems and identify the highest-impact modernization path.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book-consultation" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors no-underline text-lg font-medium">Schedule Architecture Review<ArrowRight className="w-5 h-5" /></Link>
              <Link to="/case-studies" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[var(--color-quote)] text-white rounded-lg hover:bg-[#ea580c] transition-colors no-underline text-lg font-medium">Explore More Transformations</Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
