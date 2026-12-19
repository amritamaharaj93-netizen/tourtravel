import api from './api';

export const destinationService = {
  async getAll(params = {}) {
    const { data } = await api.get('/destinations', { params });
    return data.data;
  },
  async getByIdOrSlug(idOrSlug) {
    const { data } = await api.get(`/destinations/${idOrSlug}`);
    return data.data;
  },
  async create(payload) {
    const { data } = await api.post('/destinations', payload);
    return data.data;
  },
  async update(id, payload) {
    const { data } = await api.put(`/destinations/${id}`, payload);
    return data.data;
  },
  async remove(id) {
    const { data } = await api.delete(`/destinations/${id}`);
    return data;
  },
};
