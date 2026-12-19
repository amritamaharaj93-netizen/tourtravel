import api from './api';

export const adminService = {
  async getOverview() {
    const { data } = await api.get('/admin/overview');
    return data.data;
  },
  async getDestinations() {
    const { data } = await api.get('/admin/destinations');
    return data.data;
  },
  async getTours() {
    const { data } = await api.get('/admin/tours');
    return data.data;
  },
  async getUsers(params = {}) {
    const { data } = await api.get('/admin/users', { params });
    return data.data;
  },
  async updateUser(id, payload) {
    const { data } = await api.patch(`/admin/users/${id}`, payload);
    return data;
  },
  async getBookings(params = {}) {
    const { data } = await api.get('/admin/bookings', { params });
    return data.data;
  },
  async updateBookingStatus(id, payload) {
    const { data } = await api.patch(`/admin/bookings/${id}/status`, payload);
    return data;
  },
  async getInquiries(params = {}) {
    const { data } = await api.get('/admin/inquiries', { params });
    return data.data;
  },
  async updateInquiry(id, payload) {
    const { data } = await api.patch(`/admin/inquiries/${id}`, payload);
    return data;
  },
};
