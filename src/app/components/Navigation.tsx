import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function Navigation() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  const navLinkClass = (active: boolean) =>
    `no-underline transition-all duration-200 px-3 py-2 rounded-lg text-sm font-medium ${
      active
        ? 'text-[var(--color-navy)] bg-[var(--color-soft-bg)]'
        : 'text-[var(--color-text)] hover:text-[var(--color-navy)] hover:bg-[var(--color-soft-bg)]/80'
    }`;

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-4 lg:px-6 pt-3"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <nav
        className={`max-w-7xl mx-auto rounded-2xl border transition-all duration-300 ${
          isScrolled
            ? 'bg-white/92 backdrop-blur-xl border-white/60 shadow-xl shadow-black/10'
            : 'bg-white/82 backdrop-blur-lg border-white/45 shadow-lg shadow-black/5'
        }`}
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16 md:h-[74px] px-4 sm:px-6 lg:px-7">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center space-x-3 no-underline"
            aria-label="Babultech home"
          >
            <div className="w-9 h-9 bg-[var(--color-navy)] rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-base">B</span>
            </div>
            <div className="leading-tight">
              <span className="block text-[17px] font-semibold tracking-tight text-[var(--color-navy)]">Babultech</span>
              <span className="hidden md:block text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">Revenue Systems</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            {/* Services Dropdown */}
            <div className="relative" onMouseLeave={() => setIsServicesOpen(false)}>
              <button
                className={navLinkClass(
                  location.pathname.startsWith('/services')
                ) + ' inline-flex items-center gap-1'}
                onMouseEnter={() => setIsServicesOpen(true)}
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                aria-expanded={isServicesOpen}
                aria-haspopup="true"
              >
                <span>Services</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isServicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-64 bg-white/95 backdrop-blur-xl shadow-2xl rounded-xl py-2 border border-white/80"
                  >
                    <Link
                      to="/services"
                      className="block px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] no-underline rounded-md mx-2"
                    >
                      All Services
                    </Link>
                    <div className="border-t border-[var(--color-border)] my-2"></div>
                    <Link
                      to="/services/salesforce"
                      className="block px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] no-underline rounded-md mx-2"
                    >
                      Salesforce Solutions
                    </Link>
                    <Link
                      to="/services/fullstack"
                      className="block px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] no-underline rounded-md mx-2"
                    >
                      Full-Stack Development
                    </Link>
                    <Link
                      to="/services/wordpress"
                      className="block px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] no-underline rounded-md mx-2"
                    >
                      WordPress Development
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/case-studies" className={navLinkClass(location.pathname.startsWith('/case-studies'))}>
              Case Studies
            </Link>
            <Link to="/about" className={navLinkClass(location.pathname === '/about')}>
              About
            </Link>
            <Link to="/insights" className={navLinkClass(location.pathname === '/insights')}>
              Insights
            </Link>
            <Link to="/careers" className={navLinkClass(location.pathname.startsWith('/careers'))}>
              Careers
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-2">
            <Link
              to="/book-consultation"
              className="px-4 py-2.5 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors no-underline text-sm font-semibold shadow-lg shadow-emerald-900/25 ring-1 ring-emerald-300/30"
            >
              Architecture Review
            </Link>
            <Link
              to="/case-studies"
              className="px-4 py-2.5 border border-[var(--color-border)] bg-white/45 text-[var(--color-text-muted)] rounded-lg hover:border-[var(--color-navy)] hover:text-[var(--color-navy)] transition-colors no-underline text-sm font-medium"
            >
              Case Studies
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2.5 text-[var(--color-text)] border border-[var(--color-border)] rounded-lg bg-white/70"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-t border-[var(--color-border)] py-4 px-4 sm:px-6"
            >
              <div className="flex flex-col space-y-3">
                <Link to="/services" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  All Services
                </Link>
                <Link to="/services/salesforce" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  Salesforce Solutions
                </Link>
                <Link to="/services/fullstack" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  Full-Stack Development
                </Link>
                <Link to="/services/wordpress" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  WordPress Development
                </Link>
                <Link to="/case-studies" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  Case Studies
                </Link>
                <Link to="/about" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  About
                </Link>
                <Link to="/insights" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  Insights
                </Link>
                <Link to="/careers" className="px-4 py-2 text-[var(--color-text)] hover:bg-[var(--color-soft-bg)] rounded no-underline">
                  Careers
                </Link>
                <div className="pt-3 border-t border-[var(--color-border)] space-y-2">
                  <Link
                    to="/book-consultation"
                    className="block px-4 py-2.5 bg-[var(--color-consultation)] text-white rounded-lg text-center no-underline font-medium"
                  >
                    Architecture Review
                  </Link>
                  <Link
                    to="/case-studies"
                    className="block px-4 py-2.5 border border-[var(--color-border)] bg-white/70 text-[var(--color-text)] rounded-lg text-center no-underline font-medium"
                  >
                    Case Studies
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
