import api from './api';

export const bookingService = {
  async create(payload) {
    const { data } = await api.post('/bookings', payload);
    return data;
  },
  async getMyBookings() {
    const { data } = await api.get('/bookings/my');
    return data.data;
  },
  async getById(id) {
    const { data } = await api.get(`/bookings/${id}`);
    return data.data;
  },
  async cancel(id) {
    const { data } = await api.patch(`/bookings/${id}/cancel`);
    return data;
  },
};
