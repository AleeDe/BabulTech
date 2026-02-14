import { AnimatedSection } from './AnimatedSection';
import { Shield, Lock, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function PrivacyPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[var(--color-navy)] to-[#1a3a5c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy & Legal</h1>
              <p className="text-xl text-gray-200">
                Our commitment to transparency, data protection, and ethical business practices.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 bg-white border-b border-[var(--color-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#privacy-policy" className="px-6 py-2 bg-[var(--color-soft-bg)] rounded-lg hover:bg-gray-300 transition-colors no-underline text-[var(--color-text)]">
              Privacy Policy
            </a>
            <a href="#terms" className="px-6 py-2 bg-[var(--color-soft-bg)] rounded-lg hover:bg-gray-300 transition-colors no-underline text-[var(--color-text)]">
              Terms of Service
            </a>
            <a href="#security" className="px-6 py-2 bg-[var(--color-soft-bg)] rounded-lg hover:bg-gray-300 transition-colors no-underline text-[var(--color-text)]">
              Security Practices
            </a>
            <a href="#compliance" className="px-6 py-2 bg-[var(--color-soft-bg)] rounded-lg hover:bg-gray-300 transition-colors no-underline text-[var(--color-text)]">
              Compliance
            </a>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Privacy Policy */}
          <AnimatedSection>
            <div id="privacy-policy" className="mb-16">
              <div className="flex items-center space-x-3 mb-6">
                <Lock className="w-8 h-8 text-[var(--color-navy)]" />
                <h2 className="text-3xl font-bold">Privacy Policy</h2>
              </div>
              
              <div className="prose max-w-none space-y-6 text-[var(--color-text-muted)]">
                <p className="text-lg">
                  <strong>Last updated: February 12, 2026</strong>
                </p>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">Information We Collect</h3>
                  <p>
                    When you use our website or services, we may collect the following information:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Contact information (name, email, phone, company)</li>
                    <li>Project requirements and technical specifications</li>
                    <li>Website usage data (via analytics)</li>
                    <li>Communication history and preferences</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">How We Use Your Information</h3>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>To respond to consultation requests and quote inquiries</li>
                    <li>To deliver services and communicate about projects</li>
                    <li>To improve our website and service offerings</li>
                    <li>To comply with legal obligations</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">Data Protection</h3>
                  <p>
                    We implement appropriate technical and organizational measures to protect your personal data, including:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Encrypted data transmission (TLS/SSL)</li>
                    <li>Access controls and authentication</li>
                    <li>Regular security audits and monitoring</li>
                    <li>Staff training on data protection</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">Your Rights</h3>
                  <p>You have the right to:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Access your personal data</li>
                    <li>Request correction or deletion</li>
                    <li>Object to processing</li>
                    <li>Withdraw consent at any time</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                  <p className="font-semibold text-[var(--color-text)] mb-2">Important Notice</p>
                  <p>
                    Babultech is not meant for collecting Personally Identifiable Information (PII) or securing highly sensitive data. For projects requiring HIPAA, PCI-DSS, or similar compliance, we discuss appropriate security measures during our consultation phase.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Terms of Service */}
          <AnimatedSection>
            <div id="terms" className="mb-16">
              <div className="flex items-center space-x-3 mb-6">
                <FileText className="w-8 h-8 text-[var(--color-navy)]" />
                <h2 className="text-3xl font-bold">Terms of Service</h2>
              </div>
              
              <div className="prose max-w-none space-y-6 text-[var(--color-text-muted)]">
                <p>
                  By using Babultech's services, you agree to these terms. All services are provided under written agreements that specify scope, timeline, deliverables, and payment terms.
                </p>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">Service Delivery</h3>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Milestone-based delivery with defined acceptance criteria</li>
                    <li>Weekly status updates and demos</li>
                    <li>30 days of post-launch support included</li>
                    <li>Source code and documentation transfer upon final payment</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">Payment Terms</h3>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Fixed-price or time-and-materials billing (specified in contract)</li>
                    <li>Invoices due within 30 days of receipt</li>
                    <li>Late payments may result in project suspension</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">Intellectual Property</h3>
                  <p>
                    Upon final payment, all custom work becomes your property. We retain the right to:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Use the project as a case study (with your approval)</li>
                    <li>Reuse general patterns and frameworks</li>
                    <li>Display the work in our portfolio</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Security Practices */}
          <AnimatedSection>
            <div id="security" className="mb-16">
              <div className="flex items-center space-x-3 mb-6">
                <Shield className="w-8 h-8 text-[var(--color-navy)]" />
                <h2 className="text-3xl font-bold">Security Practices</h2>
              </div>
              
              <div className="prose max-w-none space-y-6 text-[var(--color-text-muted)]">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">SOC 2 Type II Certification</h3>
                  <p>
                    We maintain SOC 2 Type II certification, which means our security controls are independently audited annually across five trust service criteria:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Security</li>
                    <li>Availability</li>
                    <li>Processing Integrity</li>
                    <li>Confidentiality</li>
                    <li>Privacy</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">Development Security</h3>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Secure code review practices</li>
                    <li>Dependency scanning and vulnerability management</li>
                    <li>Penetration testing for production systems</li>
                    <li>Encrypted credentials and secrets management</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Compliance */}
          <AnimatedSection>
            <div id="compliance" className="mb-16">
              <div className="flex items-center space-x-3 mb-6">
                <Shield className="w-8 h-8 text-[var(--color-navy)]" />
                <h2 className="text-3xl font-bold">Compliance</h2>
              </div>
              
              <div className="prose max-w-none space-y-6 text-[var(--color-text-muted)]">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">WCAG 2.2 AA Accessibility</h3>
                  <p>
                    All websites we build meet WCAG 2.2 Level AA accessibility standards, including:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Keyboard navigation support</li>
                    <li>Screen reader compatibility</li>
                    <li>Sufficient color contrast</li>
                    <li>Alternative text for images</li>
                    <li>Semantic HTML structure</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-text)] mb-3">GDPR & Privacy Regulations</h3>
                  <p>
                    We comply with GDPR, CCPA, and other privacy regulations by implementing:
                  </p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Data minimization practices</li>
                    <li>Clear consent mechanisms</li>
                    <li>Data subject rights fulfillment</li>
                    <li>Privacy-by-design principles</li>
                  </ul>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Contact */}
          <AnimatedSection>
            <div className="bg-[var(--color-soft-bg)] p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Questions About Privacy or Security?</h3>
              <p className="text-[var(--color-text-muted)] mb-6">
                If you have questions about our privacy practices, security measures, or compliance certifications, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="mailto:privacy@babultech.com"
                  className="inline-flex items-center justify-center px-6 py-3 bg-[var(--color-navy)] text-white rounded-lg hover:bg-[#152d4a] transition-colors no-underline font-medium"
                >
                  privacy@babultech.com
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3 border border-[var(--color-border)] rounded-lg hover:border-[var(--color-navy)] transition-colors no-underline text-[var(--color-text)] font-medium"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
