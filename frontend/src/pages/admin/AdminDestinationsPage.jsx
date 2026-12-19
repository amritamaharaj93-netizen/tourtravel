import { useEffect, useState } from 'react';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { destinationService } from '../../services/destinationService';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const EMPTY_FORM = {
  name: '',
  country: '',
  region: 'Southeast Asia',
  short_description: '',
  description: '',
  image_url: '',
  best_time_to_visit: '',
  currency: '',
  language: '',
  climate: '',
  highlightsText: '',
  is_featured: true,
  is_active: true,
};

export default function AdminDestinationsPage() {
  useDocumentTitle('Manage Destinations');
  const { showSuccess, showError } = useToast();

  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      const data = await adminService.getDestinations();
      setDestinations(data);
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
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (dest) => {
    setEditingId(dest.id);
    setForm({
      name: dest.name,
      country: dest.country,
      region: dest.region,
      short_description: dest.short_description,
      description: dest.description,
      image_url: dest.image_url,
      best_time_to_visit: dest.best_time_to_visit || '',
      currency: dest.currency || '',
      language: dest.language || '',
      climate: dest.climate || '',
      highlightsText: (dest.highlights_json || []).join('\n'),
      is_featured: Boolean(dest.is_featured),
      is_active: Boolean(dest.is_active),
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        highlights_json: form.highlightsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      if (editingId) {
        await destinationService.update(editingId, payload);
        showSuccess('Destination updated successfully.');
      } else {
        await destinationService.create(payload);
        showSuccess('Destination created successfully.');
      }
      setModalOpen(false);
      await loadData();
    } catch (err) {
      showError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete destination "${name}"? Related tours will also be affected.`)) return;
    try {
      await destinationService.remove(id);
      showSuccess('Destination deleted.');
      await loadData();
    } catch (err) {
      showError(err.message);
    }
  };

  const filtered = destinations.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase()) ||
      d.region.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader text="Loading destinations..." />;

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h3 className="fw-bold mb-1">Manage Destinations</h3>
          <p className="small text-muted mb-0">Create, edit, or feature destinations across the globe.</p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="btn btn-wanderly-teal btn-sm d-inline-flex align-items-center gap-2"
        >
          <Plus size={16} /> Add Destination
        </button>
      </div>

      <div className="bg-white rounded-4 p-4 border shadow-sm">
        <div className="input-group mb-4" style={{ maxWidth: 380 }}>
          <span className="input-group-text bg-light border-0">
            <Search size={16} style={{ color: '#0E8A83' }} />
          </span>
          <input
            type="text"
            className="form-control bg-light border-0"
            placeholder="Search destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="table-responsive">
          <table className="table align-middle small mb-0">
            <thead className="table-light">
              <tr>
                <th>Destination</th>
                <th>Country</th>
                <th>Region</th>
                <th>Tours</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((dest) => (
                <tr key={dest.id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img
                        src={dest.image_url}
                        alt={dest.name}
                        className="rounded-3 object-fit-cover"
                        style={{ width: 50, height: 42 }}
                      />
                      <div>
                        <div className="fw-semibold">{dest.name}</div>
                        {dest.is_featured ? (
                          <span className="badge" style={{ backgroundColor: '#F2E8D5', color: '#102A43' }}>
                            Featured
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td>{dest.country}</td>
                  <td>{dest.region}</td>
                  <td>{dest.tours_count || 0}</td>
                  <td>
                    <span className={`badge rounded-pill ${dest.is_active ? 'bg-success' : 'bg-secondary'}`}>
                      {dest.is_active ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      type="button"
                      onClick={() => openEditModal(dest)}
                      className="btn btn-sm btn-outline-primary me-2"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(dest.id, dest.name)}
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

      {/* Create / Edit Modal */}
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
                  {editingId ? 'Edit Destination' : 'Add New Destination'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setModalOpen(false)} />
              </div>
              <div className="modal-body p-4">
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Name *</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label small fw-semibold">Country *</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="form-label small fw-semibold">Region *</label>
                    <input
                      type="text"
                      required
                      className="form-control"
                      value={form.region}
                      onChange={(e) => setForm({ ...form, region: e.target.value })}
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
                      maxLength={320}
                      className="form-control"
                      value={form.short_description}
                      onChange={(e) => setForm({ ...form, short_description: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Full Description *</label>
                    <textarea
                      rows={3}
                      required
                      className="form-control"
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Best Time to Visit</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.best_time_to_visit}
                      onChange={(e) => setForm({ ...form, best_time_to_visit: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Currency</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.currency}
                      onChange={(e) => setForm({ ...form, currency: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Language</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.language}
                      onChange={(e) => setForm({ ...form, language: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Climate</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.climate}
                      onChange={(e) => setForm({ ...form, climate: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Highlights (one per line)</label>
                    <textarea
                      rows={3}
                      className="form-control"
                      value={form.highlightsText}
                      onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                    />
                  </div>
                  <div className="col-6">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="destFeatured"
                        checked={form.is_featured}
                        onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
                      />
                      <label className="form-check-label small" htmlFor="destFeatured">
                        Feature on Homepage
                      </label>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="destActive"
                        checked={form.is_active}
                        onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                      />
                      <label className="form-check-label small" htmlFor="destActive">
                        Active / Visible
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
                  {saving ? 'Saving...' : 'Save Destination'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
