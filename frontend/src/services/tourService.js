import api from './api';

export const tourService = {
  async getAll(params = {}) {
    const { data } = await api.get('/tours', { params });
    return data.data;
  },
  async getByIdOrSlug(idOrSlug) {
    const { data } = await api.get(`/tours/${idOrSlug}`);
    return data.data;
  },
  async create(payload) {
    const { data } = await api.post('/tours', payload);
    return data.data;
  },
  async update(id, payload) {
    const { data } = await api.put(`/tours/${id}`, payload);
    return data.data;
  },
  async remove(id) {
    const { data } = await api.delete(`/tours/${id}`);
    return data;
  },
};
