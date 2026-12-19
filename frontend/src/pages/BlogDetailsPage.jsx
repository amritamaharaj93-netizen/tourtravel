import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { publicService } from '../services/publicService';
import Loader from '../components/common/Loader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function BlogDetailsPage() {
  const { idOrSlug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useDocumentTitle(post?.title || 'Article');

  useEffect(() => {
    setLoading(true);
    publicService
      .getBlogByIdOrSlug(idOrSlug)
      .then(setPost)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  if (loading) return <Loader fullHeight text="Opening article..." />;
  if (error || !post) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold mb-3">Article Not Found</h2>
        <Link to="/blog" className="btn btn-wanderly-primary">
          Back to Travel Journal
        </Link>
      </div>
    );
  }

  return (
    <article style={{ backgroundColor: '#F5F7F8' }} className="py-5">
      <div className="container" style={{ maxWidth: 860 }}>
        <Link
          to="/blog"
          className="btn btn-sm btn-light border rounded-pill px-3 mb-4 d-inline-flex align-items-center gap-1"
        >
          <ArrowLeft size={15} /> Back to Journal
        </Link>

        <div className="bg-white rounded-4 shadow-sm border overflow-hidden">
          <img
            src={post.cover_image}
            alt={post.title}
            className="w-100 object-fit-cover"
            style={{ maxHeight: 440 }}
          />

          <div className="p-4 p-md-5">
            <span
              className="badge rounded-pill px-3 py-2 mb-3"
              style={{ backgroundColor: '#0E8A83' }}
            >
              {post.category}
            </span>
            <h1 className="display-6 fw-bold mb-3">{post.title}</h1>

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pb-4 mb-4 border-bottom">
              <div className="d-flex align-items-center gap-3">
                <img
                  src={post.author_avatar}
                  alt={post.author_name}
                  className="rounded-circle object-fit-cover"
                  style={{ width: 46, height: 46 }}
                />
                <div>
                  <div className="fw-semibold small">{post.author_name}</div>
                  <div className="text-muted" style={{ fontSize: '0.76rem' }}>
                    {post.author_role}
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center gap-3 small text-muted">
                <span className="d-inline-flex align-items-center gap-1">
                  <Calendar size={14} /> {post.published_at}
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <Clock size={14} /> {post.read_time_minutes} min read
                </span>
              </div>
            </div>

            <div className="lh-lg" style={{ color: '#243B53', whiteSpace: 'pre-line' }}>
              {post.content}
            </div>

            <div className="mt-5 p-4 rounded-4 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3" style={{ backgroundColor: '#F2E8D5' }}>
              <div>
                <h5 className="fw-bold mb-1">Inspired to experience this destination?</h5>
                <p className="small text-muted mb-0">Browse our curated tours designed by local experts.</p>
              </div>
              <Link to="/tours" className="btn btn-wanderly-primary btn-sm flex-shrink-0">
                Explore Tours
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
