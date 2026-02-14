import { useState } from 'react';
import { AnimatedSection } from './AnimatedSection';
import { Calendar, Clock, CheckCircle2, Check } from 'lucide-react';

export function BookConsultationPage() {
  const [isBooked, setIsBooked] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    challenge: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email';
    if (!formData.service) newErrors.service = 'Please select a service interest';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log('Consultation booked:', formData);
      setIsBooked(true);
    }
  };

  if (isBooked) {
    return (
      <div className="min-h-screen pt-20 bg-[var(--color-soft-bg)] flex items-center justify-center">
        <AnimatedSection>
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="w-20 h-20 bg-[var(--color-consultation)] rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Consultation Booked!</h1>
            <p className="text-xl text-[var(--color-text-muted)] mb-6">
              We've received your request. You'll receive a calendar invitation at <strong>{formData.email}</strong> within a few hours.
            </p>
            <div className="bg-white p-6 rounded-lg border border-[var(--color-border)] text-left">
              <h3 className="font-semibold mb-3">What happens next:</h3>
              <ul className="space-y-2 text-[var(--color-text-muted)]">
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-consultation)] mr-2 flex-shrink-0 mt-0.5" />
                  <span>You'll receive a calendar invite with a video meeting link</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-consultation)] mr-2 flex-shrink-0 mt-0.5" />
                  <span>We'll send a brief questionnaire to make the most of our time</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-consultation)] mr-2 flex-shrink-0 mt-0.5" />
                  <span>During the call, we'll discuss your challenges and explore solutions</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-consultation)] mr-2 flex-shrink-0 mt-0.5" />
                  <span>You'll leave with a clear next step (no sales pressure)</span>
                </li>
              </ul>
            </div>
          </div>
        </AnimatedSection>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-[var(--color-soft-bg)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Info */}
          <AnimatedSection>
            <div>
              <h1 className="text-4xl font-bold mb-6">Book a Free Consultation</h1>
              <p className="text-lg text-[var(--color-text-muted)] mb-8">
                A 30-minute video call to discuss your project, explore solutions, and outline next steps—with zero sales pressure.
              </p>

              <div className="space-y-6 mb-8">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[var(--color-consultation)] bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-[var(--color-consultation)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">30 Minutes</h3>
                    <p className="text-[var(--color-text-muted)]">
                      Focused conversation about your specific challenges and goals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[var(--color-consultation)] bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-[var(--color-consultation)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Flexible Scheduling</h3>
                    <p className="text-[var(--color-text-muted)]">
                      Choose a time that works for you—we accommodate most time zones.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[var(--color-consultation)] bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-[var(--color-consultation)]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">No Obligation</h3>
                    <p className="text-[var(--color-text-muted)]">
                      Get clear advice and a path forward, whether you work with us or not.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg border border-[var(--color-border)]">
                <h3 className="font-semibold mb-3">You'll leave the call with:</h3>
                <ul className="space-y-2 text-[var(--color-text-muted)]">
                  <li className="flex items-start">
                    <span className="text-[var(--color-consultation)] mr-2">•</span>
                    <span>A clearer understanding of your technical options</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-consultation)] mr-2">•</span>
                    <span>Rough timeline and budget expectations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-[var(--color-consultation)] mr-2">•</span>
                    <span>Recommendation: build, buy, or optimize?</span>
                  </li>
                </ul>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Column - Form */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-2xl font-bold mb-6">Schedule Your Consultation</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 font-medium">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]"
                    aria-required="true"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-2" role="alert">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="block mb-2 font-medium">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]"
                    aria-required="true"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-2" role="alert">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="company" className="block mb-2 font-medium">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block mb-2 font-medium">
                    Service Interest <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]"
                    aria-required="true"
                    aria-invalid={!!errors.service}
                  >
                    <option value="">Select a service...</option>
                    <option value="salesforce">Salesforce Solutions</option>
                    <option value="fullstack">Full-Stack Development</option>
                    <option value="wordpress">WordPress Development</option>
                    <option value="notsure">Not Sure — Need Guidance</option>
                  </select>
                  {errors.service && <p className="text-red-500 text-sm mt-2" role="alert">{errors.service}</p>}
                </div>

                <div>
                  <label htmlFor="challenge" className="block mb-2 font-medium">
                    Biggest Challenge (Optional)
                  </label>
                  <textarea
                    id="challenge"
                    value={formData.challenge}
                    onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                    placeholder="Brief description of what you're trying to solve..."
                    className="w-full px-4 py-3 border border-[var(--color-border)] rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-navy)]"
                    rows={4}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[var(--color-consultation)] text-white rounded-lg hover:bg-[#15803d] transition-colors font-medium text-lg"
                >
                  Book Free Consultation
                </button>

                <p className="text-xs text-[var(--color-text-muted)] text-center">
                  By submitting, you agree to our <a href="/privacy" className="underline">Privacy Policy</a>
                </p>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
