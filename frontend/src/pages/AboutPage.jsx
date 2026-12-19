import { Link } from 'react-router-dom';
import { Award, Globe, HeartHandshake, Shield } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { NewsletterSection } from '../components/home/EngagementSections';

export default function AboutPage() {
  useDocumentTitle('About Us');

  const stats = [
    { value: '45+', label: 'Curated Destinations' },
    { value: '18K+', label: 'Happy Travelers' },
    { value: '4.9/5', label: 'Average Guest Rating' },
    { value: '24/7', label: 'Concierge Support' },
  ];

  const pillars = [
    {
      icon: Globe,
      title: 'Local Insider Access',
      desc: 'We partner directly with boutique resorts, private boat captains, and regional guides so you experience places authentically.',
    },
    {
      icon: HeartHandshake,
      title: 'Human-First Curation',
      desc: 'Every itinerary is stress-tested for pacing, comfort, and memorable moments rather than rushed tourist checklists.',
    },
    {
      icon: Shield,
      title: 'Protected Every Mile',
      desc: 'From transparent pricing to real-time travel assistance, your peace of mind is woven into every booking.',
    },
    {
      icon: Award,
      title: 'Sustainable Luxury',
      desc: 'We champion eco-conscious lodges and community-led experiences that preserve destinations for future generations.',
    },
  ];

  return (
    <>
      <section
        className="section-padding text-white position-relative"
        style={{
          background:
            'linear-gradient(135deg, rgba(16,42,67,0.92), rgba(14,138,131,0.85)), url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1600&q=80") center/cover',
        }}
      >
        <div className="container py-5 text-center">
          <span
            className="eyebrow-badge mb-3"
            style={{ backgroundColor: 'rgba(242,232,213,0.2)', color: '#F2E8D5' }}
          >
            Our Story
          </span>
          <h1 className="display-4 fw-bold text-white mb-3">
            Crafting Journeys That Stay With You Forever
          </h1>
          <p className="lead opacity-85 mx-auto" style={{ maxWidth: 680 }}>
            Wanderly was founded with a singular belief: travel should feel effortless, deeply
            personal, and richly rewarding.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=85"
                alt="Scenic mountain lake travel"
                className="w-100 rounded-4 shadow-lg object-fit-cover"
                style={{ height: 420 }}
              />
            </div>
            <div className="col-lg-6">
              <span className="eyebrow-badge mb-3">Discover the World. Create Memories.</span>
              <h2 className="display-6 fw-bold mb-3">
                Designed by Explorers, Perfected for Modern Travelers
              </h2>
              <p className="text-muted mb-3">
                Whether it is waking up in a cedar houseboat on Dal Lake, riding the Glacier Express
                through snow-covered Swiss valleys, or sailing across Santorini’s caldera at dusk,
                we obsess over the details that elevate a holiday into a lifelong story.
              </p>
              <p className="text-muted mb-4">
                Our team of destination specialists curates every route, hotel, and local guide with
                transparency and care—combining luxury hospitality with authentic cultural discovery.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link to="/tours" className="btn btn-wanderly-primary">
                  Browse Tour Packages
                </Link>
                <Link to="/contact" className="btn btn-wanderly-accent">
                  Plan a Custom Trip
                </Link>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-5 pt-4">
            {stats.map((item) => (
              <div key={item.label} className="col-6 col-md-3">
                <div className="p-4 rounded-4 text-center" style={{ backgroundColor: '#F5F7F8' }}>
                  <div className="display-5 font-display fw-bold mb-1" style={{ color: '#0E8A83' }}>
                    {item.value}
                  </div>
                  <div className="small fw-medium text-muted">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
        <div className="container">
          <div className="text-center mx-auto mb-5" style={{ maxWidth: 640 }}>
            <span className="eyebrow-badge mb-3">Our Philosophy</span>
            <h2 className="display-6 fw-bold">Built Around Trust &amp; Craft</h2>
          </div>
          <div className="row g-4">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="col-md-6 col-lg-3">
                <div className="bg-white rounded-4 p-4 h-100 shadow-sm border">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-3 text-white mb-3"
                    style={{ width: 46, height: 46, backgroundColor: '#102A43' }}
                  >
                    <Icon size={21} />
                  </div>
                  <h5 className="fw-bold font-sans mb-2">{title}</h5>
                  <p className="small text-muted mb-0">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
