import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found');
  return (
    <div className="container py-5 my-5 text-center">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
        style={{ width: 84, height: 84, backgroundColor: '#F2E8D5', color: '#102A43' }}
      >
        <Compass size={40} />
      </div>
      <h1 className="display-2 font-display fw-bold mb-2">404</h1>
      <h3 className="fw-bold mb-3">Looks Like You Wandered Off the Map</h3>
      <p className="text-muted mx-auto mb-4" style={{ maxWidth: 480 }}>
        The page you are looking for might have been moved or does not exist. Let us guide you back
        to extraordinary destinations.
      </p>
      <div className="d-flex justify-content-center gap-3">
        <Link to="/" className="btn btn-wanderly-primary">
          Return Home
        </Link>
        <Link to="/tours" className="btn btn-wanderly-accent">
          Explore Tours
        </Link>
      </div>
    </div>
  );
}
