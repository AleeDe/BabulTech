import { Link } from 'react-router-dom';
import { Mail, Phone, Linkedin, Github, Shield, Award } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-navy)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <span className="text-[var(--color-navy)] font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-semibold">Babultech</span>
            </div>
            <p className="text-gray-300 mb-4">
              Building enterprise-grade software solutions that drive measurable business outcomes.
            </p>
            <div className="flex space-x-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors no-underline" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors no-underline" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/services/salesforce" className="text-gray-300 hover:text-white transition-colors no-underline">
                  Salesforce Solutions
                </Link>
              </li>
              <li>
                <Link to="/services/fullstack" className="text-gray-300 hover:text-white transition-colors no-underline">
                  Full-Stack Development
                </Link>
              </li>
              <li>
                <Link to="/services/wordpress" className="text-gray-300 hover:text-white transition-colors no-underline">
                  WordPress Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors no-underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="text-gray-300 hover:text-white transition-colors no-underline">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-gray-300 hover:text-white transition-colors no-underline">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-gray-300 hover:text-white transition-colors no-underline">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Get in Touch</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-300">
                <Mail className="w-4 h-4" />
                <a href="mailto:hello@babultech.com" className="hover:text-white transition-colors no-underline">
                  hello@babultech.com
                </a>
              </li>
              <li className="flex items-center space-x-2 text-gray-300">
                <Phone className="w-4 h-4" />
                <a href="tel:+1234567890" className="hover:text-white transition-colors no-underline">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
            <div className="mt-6 space-y-2">
              <Link
                to="/book-consultation"
                className="block px-4 py-2 bg-[var(--color-consultation)] text-white rounded-lg text-center hover:bg-[#15803d] transition-colors no-underline"
              >
                Book Consultation
              </Link>
              <Link
                to="/book-consultation"
                className="block px-4 py-2 bg-[var(--color-quote)] text-white rounded-lg text-center hover:bg-[#ea580c] transition-colors no-underline"
              >
                Request Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-300 text-sm">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>SOC 2 Type II Certified</span>
            </div>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span>WCAG 2.2 AA Compliant</span>
            </div>
            <Link to="/privacy" className="flex items-center space-x-2 hover:text-white transition-colors no-underline">
              <span>Privacy & Legal</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; {currentYear} Babultech. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Babultech is not meant for collecting PII or securing sensitive data.
          </p>
        </div>
      </div>
    </footer>
  );
}
