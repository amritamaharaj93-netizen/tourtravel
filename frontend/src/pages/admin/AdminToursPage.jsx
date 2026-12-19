import { useEffect, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { tourService } from '../../services/tourService';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const CATEGORIES = [
  'Adventure Tours',
  'Honeymoon Packages',
  'Family Holidays',
  'Luxury Travel',
  'Cultural Tours',
  'Beach Vacations',
];

const EMPTY_TOUR = {
  destination_id: '',
  title: '',
  category: 'Luxury Travel',
  duration_days: 5,
  duration_label: '5 Days / 4 Nights',
  price_per_person: 1990,
  discount_price: '',
  max_group_size: 10,
  difficulty: 'Easy',
  short_description: '',
  overview: '',
  image_url: '',
  inclusionsText: 'Boutique 5-star accommodations\nDaily gourmet breakfast\nPrivate airport transfers',
  exclusionsText: 'International flights\nTravel insurance',
  is_featured: true,
  is_active: true,
};

export default function AdminToursPage() {
  useDocumentTitle('Manage Tour Packages');
  const { showSuccess, showError } = useToast();

  const [tours, setTours] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_TOUR);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      const [tourData, destData] = await Promise.all([
        adminService.getTours(),
        adminService.getDestinations(),
      ]);
      setTours(tourData);
      setDestinations(destData);
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openCreateModal = () => {
    setEditingId(null);
    setForm({
      ...EMPTY_TOUR,
      destination_id: destinations[0]?.id || '',
    });
    setModalOpen(true);
  };

  const openEditModal = (tour) => {
    setEditingId(tour.id);
    setForm({
      destination_id: tour.destination_id,
      title: tour.title,
      category: tour.category,
      duration_days: tour.duration_days,
      duration_label: tour.duration_label,
      price_per_person: tour.price_per_person,
      discount_price: tour.discount_price || '',
      max_group_size: tour.max_group_size,
      difficulty: tour.difficulty,
      short_description: tour.short_description,
      overview: tour.overview,
      image_url: tour.image_url,
      inclusionsText: (tour.inclusions_json || []).join('\n'),
      exclusionsText: (tour.exclusions_json || []).join('\n'),
      is_featured: Boolean(tour.is_featured),
      is_active: Boolean(tour.is_active),
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        destination_id: Number(form.destination_id),
        duration_days: Number(form.duration_days),
        price_per_person: Number(form.price_per_person),
        discount_price: form.discount_price ? Number(form.discount_price) : null,
        max_group_size: Number(form.max_group_size),
        inclusions_json: form.inclusionsText.split('\n').map((s) => s.trim()).filter(Boolean),
        exclusions_json: form.exclusionsText.split('\n').map((s) => s.trim()).filter(Boolean),
      };

      if (editingId) {
        await tourService.update(editingId, payload);
        showSuccess('Tour package updated successfully.');
      } else {
        await tourService.create(payload);
        showSuccess('Tour package created successfully.');
      }
      setModalOpen(false);
      await loadData();
    } catch (err) {
      showError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete tour package "${title}"?`)) return;
    try {
      await tourService.remove(id);
      showSuccess('Tour package deleted.');
      await loadData();
    } catch (err) {
      showError(err.message);
    }
  };

  const filtered = tours.filter((t) => {
    const matchSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.destination_name || '').toLowerCase().includes(search.toLowerCase());
    const matchCat = !categoryFilter || t.category === categoryFilter;
    return matchSearch && matchCat;
  });

  if (loading) return <Loader text="Loading tour packages..." />;

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h3 className="fw-bold mb-1">Manage Tour Packages</h3>
          <p className="small text-muted mb-0">Publish itineraries, pricing, and availability.</p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="btn btn-wanderly-teal btn-sm d-inline-flex align-items-center gap-2"
        >
          <Plus size={16} /> Add Tour Package
        </button>
      </div>

      <div className="bg-white rounded-4 p-4 border shadow-sm">
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-light border-0">
                <Search size={16} style={{ color: '#0E8A83' }} />
              </span>
              <input
                type="text"
                className="form-control bg-light border-0"
                placeholder="Search by tour title or destination..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-4">
            <select
              className="form-select bg-light border-0"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle small mb-0">
            <thead className="table-light">
              <tr>
                <th>Tour Package</th>
                <th>Destination</th>
                <th>Category</th>
                <th>Duration</th>
                <th>Price</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={t.image_url}
                        alt={t.title}
                        className="rounded-3 object-fit-cover"
                        style={{ width: 52, height: 42 }}
                      />
                      <div className="fw-semibold">{t.title}</div>
                    </div>
                  </td>
                  <td>{t.destination_name}</td>
                  <td>{t.category}</td>
                  <td>{t.duration_label}</td>
                  <td className="fw-semibold">
                    ₹{Number(t.discount_price || t.price_per_person).toLocaleString('en-IN')}
                  </td>
                  <td>
                    <span className={`badge rounded-pill ${t.is_active ? 'bg-success' : 'bg-secondary'}`}>
                      {t.is_active ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      type="button"
                      onClick={() => openEditModal(t)}
                      className="btn btn-sm btn-outline-primary me-2"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(t.id, t.title)}
                      className="btn btn-sm btn-outline-danger"
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div
          className="modal d-block"
          style={{ backgroundColor: 'rgba(16, 42, 67, 0.55)' }}
          onClick={() => setModalOpen(false)}
        >
          <div className="modal-dialog modal-lg modal-dialog-scrollable" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSave} className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header px-4 py-3">
                <h5 className="modal-title fw-bold font-sans">
                  {editingId ? 'Edit Tour Package' : 'Create Tour Package'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setModalOpen(false)} />
              </div>
              <div className="modal-body p-4">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Destination *</label>
                    <select
                      required
                      className="form-select"
                      value={form.destination_id}
                      onChange={(e) => setForm({ ...form, destination_id: e.target.value })}
                    >
                      {destinations.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Category *</label>
                    <select
                      required
                      className="form-select"
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Tour Title *</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label small fw-semibold">Days *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      className="form-control"
                      value={form.duration_days}
                      onChange={(e) => setForm({ ...form, duration_days: e.target.value })}
                    />
                  </div>
                  <div className="col-md-5">
                    <label className="form-label small fw-semibold">Duration Label</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.duration_label}
                      onChange={(e) => setForm({ ...form, duration_label: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Difficulty</label>
                    <select
                      className="form-select"
                      value={form.difficulty}
                      onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
                    >
                      <option value="Easy">Easy</option>
                      <option value="Moderate">Moderate</option>
                      <option value="Challenging">Challenging</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Price (₹) *</label>
                    <input
                      type="number"
                      required
                      min={1}
                      className="form-control"
                      value={form.price_per_person}
                      onChange={(e) => setForm({ ...form, price_per_person: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Offer Price (₹)</label>
                    <input
                      type="number"
                      min={1}
                      className="form-control"
                      value={form.discount_price}
                      onChange={(e) => setForm({ ...form, discount_price: e.target.value })}
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label small fw-semibold">Max Group Size</label>
                    <input
                      type="number"
                      min={1}
                      className="form-control"
                      value={form.max_group_size}
                      onChange={(e) => setForm({ ...form, max_group_size: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Cover Image URL *</label>
                    <input
                      type="url"
                      required
                      className="form-control"
                      value={form.image_url}
                      onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Short Description *</label>
                    <input
                      type="text"
                      required
                      maxLength={340}
                      className="form-control"
                      value={form.short_description}
                      onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Overview *</label>
                    <textarea
                      rows={3}
                      required
                      className="form-control"
                      value={form.overview}
                      onChange={(e) => setForm({ ...form, overview: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Inclusions (one per line)</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={form.inclusionsText}
                      onChange={(e) => setForm({ ...form, inclusionsText: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Exclusions (one per line)</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={form.exclusionsText}
                      onChange={(e) => setForm({ ...form, exclusionsText: e.target.value })}
                    />
                  </div>
                  <div className="col-6">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="tourFeatured"
                        checked={form.is_featured}
                        onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                      />
                      <label className="form-check-label small" htmlFor="tourFeatured">
                        Feature on Homepage
                      </label>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="tourActive"
                        checked={form.is_active}
                        onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                      />
                      <label className="form-check-label small" htmlFor="tourActive">
                        Active / Published
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer px-4 py-3">
                <button
                  type="button"
                  className="btn btn-light rounded-pill px-4"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn btn-wanderly-primary px-4">
                  {saving ? 'Saving...' : 'Save Tour Package'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
