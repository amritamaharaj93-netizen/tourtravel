import { Link } from 'react-router-dom';
import { Compass, Mail, MapPin, Phone } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaXTwitter, FaYoutube } from 'react-icons/fa6';

export default function Footer() {
  const popularDestinations = [
    { name: 'Bali, Indonesia', slug: 'bali-indonesia' },
    { name: 'Paris, France', slug: 'paris-france' },
    { name: 'Switzerland', slug: 'switzerland' },
    { name: 'Dubai, UAE', slug: 'dubai-uae' },
    { name: 'Maldives', slug: 'maldives' },
    { name: 'Kashmir, India', slug: 'kashmir-india' },
  ];

  return (
    <footer style={{ backgroundColor: '#102A43', color: '#E2E8F0' }}>
      <div className="container py-5">
        <div className="row g-4 py-3">
          {/* Company Info */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="d-inline-flex align-items-center gap-2 text-decoration-none mb-3">
              <span
                className="d-flex align-items-center justify-content-center rounded-circle text-white"
                style={{ width: 42, height: 42, backgroundColor: '#0E8A83' }}
              >
                <Compass size={22} />
              </span>
              <span className="font-display fw-bold fs-3 text-white">Wanderly</span>
            </Link>
            <p className="small mb-2 fw-medium" style={{ color: '#F2E8D5' }}>
              Discover the World. Create Memories.
            </p>
            <p className="small opacity-75 mb-4" style={{ maxWidth: 340 }}>
              Curating bespoke luxury escapes, authentic cultural immersions, and seamless
              worldwide journeys crafted by destination specialists.
            </p>
            <div className="d-flex align-items-center gap-2">
              {[
                { icon: FaInstagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: FaFacebookF, label: 'Facebook', href: 'https://facebook.com' },
                { icon: FaXTwitter, label: 'X', href: 'https://x.com' },
                { icon: FaYoutube, label: 'YouTube', href: 'https://youtube.com' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="d-flex align-items-center justify-content-center rounded-circle text-white"
                  style={{
                    width: 38,
                    height: 38,
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="text-white fw-semibold mb-3 font-sans">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              <li>
                <Link to="/" className="text-white opacity-75">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="text-white opacity-75">
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/tours" className="text-white opacity-75">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-white opacity-75">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-white opacity-75">
                  Travel Journal
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white opacity-75">
                  Contact Concierge
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-semibold mb-3 font-sans">Popular Destinations</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small mb-0">
              {popularDestinations.map((dest) => (
                <li key={dest.slug}>
                  <Link to={`/destinations/${dest.slug}`} className="text-white opacity-75">
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-semibold mb-3 font-sans">Contact Concierge</h6>
            <ul className="list-unstyled d-flex flex-column gap-3 small mb-0 opacity-85">
              <li className="d-flex align-items-start gap-2">
                <MapPin size={16} className="flex-shrink-0 mt-1" style={{ color: '#F28C6B' }} />
                <span>480 Madison Avenue, Suite 1800, New York, NY 10022</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Phone size={16} className="flex-shrink-0" style={{ color: '#F28C6B' }} />
                <span>+1 (800) 555-0194</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <Mail size={16} className="flex-shrink-0" style={{ color: '#F28C6B' }} />
                <span>concierge@wanderly.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.12)' }} />

        <div className="d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 small opacity-75">
          <p className="mb-0">© {new Date().getFullYear()} Wanderly Travel &amp; Tours. All rights reserved.</p>
          <div className="d-flex gap-3">
            <Link to="/about" className="text-white">
              Privacy Policy
            </Link>
            <Link to="/contact" className="text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
