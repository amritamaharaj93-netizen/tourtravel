import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Quote } from 'lucide-react';
import RatingStars from '../common/RatingStars';
import SectionHeader from '../common/SectionHeader';
import { publicService } from '../../services/publicService';
import { useToast } from '../../context/ToastContext';

export function TestimonialsSection({ reviews = [] }) {
  if (!reviews.length) return null;

  return (
    <section className="section-padding" style={{ backgroundColor: '#102A43' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Traveler Stories"
          title="Memories Shared by Our Guests"
          subtitle="Verified reflections from travelers who explored the world with Wanderly."
          light
        />
        <div className="row g-4">
          {reviews.slice(0, 3).map((review) => (
            <div key={review.id} className="col-lg-4">
              <div className="bg-white rounded-4 p-4 h-100 d-flex flex-column shadow-lg">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <RatingStars rating={review.rating} showValue={false} />
                  <Quote size={22} style={{ color: '#0E8A83', opacity: 0.45 }} />
                </div>
                <h6 className="fw-bold mb-2 font-sans" style={{ color: '#102A43' }}>
                  “{review.title}”
                </h6>
                <p className="small text-muted flex-grow-1 mb-4">{review.comment}</p>
                <div className="d-flex align-items-center gap-3 pt-3 border-top">
                  <img
                    src={
                      review.reviewer_avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        review.reviewer_name
                      )}&background=0E8A83&color=fff`
                    }
                    alt={review.reviewer_name}
                    className="rounded-circle object-fit-cover"
                    style={{ width: 46, height: 46 }}
                  />
                  <div>
                    <div className="fw-semibold small" style={{ color: '#102A43' }}>
                      {review.reviewer_name}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {review.reviewer_location} • {review.destination_name}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TravelBlogSection({ posts = [] }) {
  if (!posts.length) return null;

  return (
    <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-5 gap-3">
          <div>
            <span className="eyebrow-badge mb-3">Wanderly Journal</span>
            <h2 className="display-6 fw-bold mb-1">Latest Travel Inspiration</h2>
            <p className="text-muted mb-0">
              Field notes, insider guides, and slow-travel stories from around the world.
            </p>
          </div>
          <Link to="/blog" className="btn btn-wanderly-primary btn-sm align-self-start align-self-md-end">
            View All Articles
          </Link>
        </div>

        <div className="row g-4">
          {posts.slice(0, 3).map((post) => (
            <div key={post.id} className="col-md-6 col-lg-4">
              <article className="wanderly-card h-100 d-flex flex-column">
                <div className="wanderly-card-img-wrap" style={{ height: 220 }}>
                  <img
                    src={post.cover_image}
                    alt={post.title}
                    className="w-100 h-100 object-fit-cover"
                    loading="lazy"
                  />
                  <span
                    className="position-absolute top-0 start-0 m-3 px-3 py-1 rounded-pill small fw-medium text-white"
                    style={{ backgroundColor: '#102A43' }}
                  >
                    {post.category}
                  </span>
                </div>
                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="small text-muted mb-2">
                    {post.published_at} • {post.read_time_minutes} min read
                  </div>
                  <h4 className="h5 fw-bold mb-2 lh-snug">{post.title}</h4>
                  <p className="small text-muted flex-grow-1 mb-4">{post.excerpt}</p>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="fw-semibold small d-inline-flex align-items-center gap-2"
                    style={{ color: '#0E8A83' }}
                  >
                    Read More <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showSuccess, showError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      showError('Please enter your email address.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await publicService.subscribeNewsletter(email.trim());
      showSuccess(res.message);
      setEmail('');
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-padding bg-white">
      <div className="container">
        <div
          className="rounded-4 p-4 p-md-5 text-white position-relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #102A43 0%, #0E8A83 100%)' }}
        >
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <span
                className="eyebrow-badge mb-3"
                style={{ backgroundColor: 'rgba(255,255,255,0.16)', color: '#F2E8D5' }}
              >
                <Mail size={14} /> Private Dispatch
              </span>
              <h2 className="text-white fw-bold mb-2">
                Unlock Curated Escapes &amp; Seasonal Offers
              </h2>
              <p className="mb-0 opacity-85 small">
                Join 40,000+ global explorers receiving handpicked destination guides and early
                booking privileges.
              </p>
            </div>
            <div className="col-lg-6">
              <form onSubmit={handleSubmit} className="d-flex flex-column flex-sm-row gap-2">
                <input
                  type="email"
                  required
                  className="form-control form-control-lg border-0 rounded-pill px-4"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-wanderly-accent btn-lg px-4 flex-shrink-0"
                >
                  {submitting ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
