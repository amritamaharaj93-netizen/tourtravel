import { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { publicService } from '../services/publicService';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function ContactPage() {
  useDocumentTitle('Contact Us');
  const { showSuccess, showError } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await publicService.submitContact(form);
      showSuccess(res.message);
      setSubmitted(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="section-padding text-white" style={{ backgroundColor: '#102A43' }}>
        <div className="container py-3 text-center">
          <span
            className="eyebrow-badge mb-3"
            style={{ backgroundColor: 'rgba(242,232,213,0.2)', color: '#F2E8D5' }}
          >
            24/7 Travel Concierge
          </span>
          <h1 className="display-5 fw-bold text-white mb-2">Get in Touch With Wanderly</h1>
          <p className="opacity-80 mb-0 mx-auto" style={{ maxWidth: 600 }}>
            Have a custom itinerary in mind or questions about an upcoming departure? Our specialists
            are ready to assist.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
        <div className="container py-3">
          <div className="row g-5">
            <div className="col-lg-5">
              <div className="bg-white rounded-4 p-4 p-md-5 shadow-sm border h-100">
                <h3 className="fw-bold mb-3">Concierge Headquarters</h3>
                <p className="text-muted small mb-4">
                  Reach out directly by phone, email, or send us a message through the inquiry form.
                </p>

                <div className="d-flex flex-column gap-4">
                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0"
                      style={{ width: 42, height: 42, backgroundColor: '#0E8A83' }}
                    >
                      <MapPin size={19} />
                    </div>
                    <div>
                      <h6 className="fw-bold font-sans mb-1">Address</h6>
                      <p className="small text-muted mb-0">
                        480 Madison Avenue, Suite 1800, New York, NY 10022
                      </p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0"
                      style={{ width: 42, height: 42, backgroundColor: '#0E8A83' }}
                    >
                      <Phone size={19} />
                    </div>
                    <div>
                      <h6 className="fw-bold font-sans mb-1">Phone</h6>
                      <p className="small text-muted mb-0">+1 (800) 555-0194</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0"
                      style={{ width: 42, height: 42, backgroundColor: '#0E8A83' }}
                    >
                      <Mail size={19} />
                    </div>
                    <div>
                      <h6 className="fw-bold font-sans mb-1">Email</h6>
                      <p className="small text-muted mb-0">concierge@wanderly.com</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0"
                      style={{ width: 42, height: 42, backgroundColor: '#0E8A83' }}
                    >
                      <Clock size={19} />
                    </div>
                    <div>
                      <h6 className="fw-bold font-sans mb-1">Support Hours</h6>
                      <p className="small text-muted mb-0">24/7 Emergency Traveler Assistance</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="bg-white rounded-4 p-4 p-md-5 shadow-sm border">
                <h3 className="fw-bold mb-2">Send Us a Message</h3>
                <p className="small text-muted mb-4">
                  Tell us where you dream of going and when. We reply within one business day.
                </p>

                {submitted && (
                  <div className="alert alert-success rounded-3 small mb-4">
                    Your inquiry has been received and saved! A Wanderly specialist will contact you soon.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Full Name *</label>
                      <input
                        type="text"
                        required
                        className="form-control"
                        placeholder="Jane Doe"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Email Address *</label>
                      <input
                        type="email"
                        required
                        className="form-control"
                        placeholder="jane@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control"
                        placeholder="+1 (555) 123-4567"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label small fw-semibold">Subject *</label>
                      <input
                        type="text"
                        required
                        className="form-control"
                        placeholder="Custom Honeymoon / Group Inquiry"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label small fw-semibold">Message *</label>
                      <textarea
                        rows={5}
                        required
                        minLength={10}
                        className="form-control"
                        placeholder="Share your preferred destinations, dates, and travel style..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                      />
                    </div>
                    <div className="col-12">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn btn-wanderly-accent px-5 py-3 d-inline-flex align-items-center gap-2"
                      >
                        <Send size={16} />
                        {submitting ? 'Sending Message...' : 'Send Inquiry'}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
