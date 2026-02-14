import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { SalesforcePage } from './components/SalesforcePage';
import { FullStackPage } from './components/FullStackPage';
import { WordPressPage } from './components/WordPressPage';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { CaseStudyDetailPage } from './components/CaseStudyDetailPage';
import { AboutPage } from './components/AboutPage';
import { BookConsultationPage } from './components/BookConsultationPage';
import { InsightsPage } from './components/InsightsPage';
import { CareersPage } from './components/CareersPage';
import { CareerRoleDetailPage } from './components/CareerRoleDetailPage';
import { PrivacyPage } from './components/PrivacyPage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <div className="min-h-screen pt-20 flex items-center justify-center bg-[var(--color-soft-bg)]">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-[var(--color-navy)] mb-4">404</h1>
        <h2 className="text-3xl font-semibold mb-4">Page Not Found</h2>
        <p className="text-xl text-[var(--color-text-muted)] mb-8">
          The page you're looking for doesn't exist.
        </p>
        <a
          href="/"
          className="inline-flex items-center px-8 py-4 bg-[var(--color-navy)] text-white rounded-lg hover:bg-[#152d4a] transition-colors no-underline text-lg font-medium"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/salesforce" element={<SalesforcePage />} />
            <Route path="/services/fullstack" element={<FullStackPage />} />
            <Route path="/services/wordpress" element={<WordPressPage />} />
            <Route path="/case-studies" element={<CaseStudiesPage />} />
            <Route path="/case-studies/:id" element={<CaseStudyDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/book-consultation" element={<BookConsultationPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/careers/:id" element={<CareerRoleDetailPage />} />
            <Route path="/labs" element={<Navigate to="/careers" replace />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
