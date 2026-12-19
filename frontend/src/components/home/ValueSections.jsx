import { Link } from 'react-router-dom';
import { Award, Compass, Headphones, ShieldCheck, Sliders } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const BENEFITS = [
  {
    icon: Award,
    title: 'Best Price Guarantee',
    description: 'Transparent luxury pricing with curated resort partnerships and zero hidden fees.',
  },
  {
    icon: Compass,
    title: 'Expert Tour Guides',
    description: 'Hand-vetted local historians, alpine specialists, and private cultural insiders.',
  },
  {
    icon: Sliders,
    title: 'Customized Travel Plans',
    description: 'Flexible pacing, tailored excursions, and handpicked boutique accommodations.',
  },
  {
    icon: Headphones,
    title: '24/7 Customer Support',
    description: 'Dedicated travel concierge reachable anywhere in the world at any hour.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Booking',
    description: 'Protected reservations, verified operators, and flexible date adjustments.',
  },
];

const EXPERIENCES = [
  {
    title: 'Adventure Tours',
    subtitle: 'Alpine peaks, glaciers & thrilling trails',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Honeymoon Packages',
    subtitle: 'Private villas & romantic sunsets',
    image: 'https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Family Holidays',
    subtitle: 'Effortless multi-generation memories',
    image: 'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Luxury Travel',
    subtitle: 'Five-star suites & bespoke charters',
    image: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cultural Tours',
    subtitle: 'Living heritage, art & gastronomy',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Beach Vacations',
    subtitle: 'Turquoise lagoons & barefoot bliss',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Choose Your Destination',
    desc: 'Browse iconic cities, serene islands, and mountain sanctuaries across the globe.',
  },
  {
    step: '02',
    title: 'Select Your Tour Package',
    desc: 'Compare handcrafted day-by-day itineraries, inclusions, and verified traveler reviews.',
  },
  {
    step: '03',
    title: 'Confirm Your Booking',
    desc: 'Reserve instantly online with traveler details and receive your unique booking reference.',
  },
  {
    step: '04',
    title: 'Enjoy Your Journey',
    desc: 'Travel effortlessly with 24/7 Wanderly concierge care and local expertise.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <SectionHeader
          eyebrow="The Wanderly Standard"
          title="Why Discerning Travelers Choose Us"
          subtitle="We blend boutique hospitality with seamless logistics so every mile feels effortless."
        />
        <div className="row g-4 justify-content-center">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="col-md-6 col-lg-4">
              <div className="p-4 rounded-4 h-100 border" style={{ backgroundColor: '#F5F7F8' }}>
                <div
                  className="d-inline-flex align-items-center justify-content-center rounded-3 mb-3 text-white"
                  style={{ width: 48, height: 48, backgroundColor: '#0E8A83' }}
                >
                  <Icon size={22} />
                </div>
                <h5 className="fw-bold mb-2 font-sans" style={{ color: '#102A43' }}>
                  {title}
                </h5>
                <p className="small text-muted mb-0">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TravelExperiences() {
  return (
    <section className="section-padding" style={{ backgroundColor: '#F2E8D5' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Curated Styles"
          title="Travel Experiences Tailored to You"
          subtitle="Select a travel mood and explore packages crafted around what moves you most."
        />
        <div className="row g-4">
          {EXPERIENCES.map((exp) => (
            <div key={exp.title} className="col-sm-6 col-lg-4">
              <Link
                to={`/tours?category=${encodeURIComponent(exp.title)}`}
                className="d-block position-relative rounded-4 overflow-hidden shadow-sm text-decoration-none"
                style={{ height: 240 }}
              >
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-100 h-100 object-fit-cover"
                  loading="lazy"
                />
                <div
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex flex-column justify-content-end p-4"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(16,42,67,0.12) 0%, rgba(16,42,67,0.82) 100%)',
                  }}
                >
                  <h4 className="text-white fw-bold mb-1">{exp.title}</h4>
                  <p className="small mb-0" style={{ color: '#F2E8D5' }}>
                    {exp.subtitle}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="container">
        <SectionHeader
          eyebrow="Effortless Planning"
          title="How Wanderly Works"
          subtitle="From inspiration to takeoff in four simple, transparent steps."
        />
        <div className="row g-4">
          {STEPS.map((item) => (
            <div key={item.step} className="col-sm-6 col-lg-3">
              <div className="p-4 rounded-4 h-100 border position-relative bg-white shadow-sm">
                <span
                  className="font-display fw-bold display-5 d-block mb-3"
                  style={{ color: 'rgba(14, 138, 131, 0.25)' }}
                >
                  {item.step}
                </span>
                <h5 className="fw-bold mb-2 font-sans" style={{ color: '#102A43' }}>
                  {item.title}
                </h5>
                <p className="small text-muted mb-0">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
