import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { publicService } from '../services/publicService';
import Loader from '../components/common/Loader';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function BlogPage() {
  useDocumentTitle('Travel Journal');
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const debouncedSearch = useDebounce(search, 300);

  const categories = ['', 'Destination Guides', 'Luxury Travel', 'Food & Culture'];

  useEffect(() => {
    let active = true;
    setLoading(true);
    publicService
      .getBlogs({ search: debouncedSearch, category })
      .then((data) => {
        if (active) setPosts(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [debouncedSearch, category]);

  return (
    <>
      <section className="section-padding text-white" style={{ backgroundColor: '#102A43' }}>
        <div className="container py-3 text-center">
          <span
            className="eyebrow-badge mb-3"
            style={{ backgroundColor: 'rgba(242,232,213,0.2)', color: '#F2E8D5' }}
          >
            Wanderly Journal
          </span>
          <h1 className="display-5 fw-bold text-white mb-2">Stories, Guides &amp; Field Notes</h1>
          <p className="opacity-80 mb-0 mx-auto" style={{ maxWidth: 600 }}>
            Editorial insights from our global curators to inspire your next departure.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
        <div className="container">
          <div className="bg-white rounded-4 shadow-sm p-3 p-md-4 mb-5 border">
            <div className="row g-3 align-items-center">
              <div className="col-md-7">
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <Search size={17} style={{ color: '#0E8A83' }} />
                  </span>
                  <input
                    type="text"
                    className="form-control bg-light border-0"
                    placeholder="Search travel stories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-5">
                <select
                  className="form-select bg-light border-0"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {categories.filter(Boolean).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <Loader text="Loading travel journal..." />
          ) : posts.length === 0 ? (
            <div className="bg-white rounded-4 p-5 text-center border">
              <h5 className="fw-bold">No articles matched your search</h5>
            </div>
          ) : (
            <div className="row g-4">
              {posts.map((post) => (
                <div key={post.id} className="col-md-6 col-lg-4">
                  <article className="wanderly-card h-100 d-flex flex-column">
                    <div className="wanderly-card-img-wrap" style={{ height: 230 }}>
                      <img
                        src={post.cover_image}
                        alt={post.title}
                        className="w-100 h-100 object-fit-cover"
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
                      <h3 className="h5 fw-bold mb-2">{post.title}</h3>
                      <p className="small text-muted flex-grow-1 mb-4">{post.excerpt}</p>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="fw-semibold small d-inline-flex align-items-center gap-2"
                        style={{ color: '#0E8A83' }}
                      >
                        Read Full Article <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
