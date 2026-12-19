import api from './api';

export const publicService = {
  async getFeaturedReviews(limit = 6) {
    const { data } = await api.get('/reviews/featured', { params: { limit } });
    return data.data;
  },
  async createReview(payload) {
    const { data } = await api.post('/reviews', payload);
    return data;
  },
  async submitContact(payload) {
    const { data } = await api.post('/contact', payload);
    return data;
  },
  async subscribeNewsletter(email) {
    const { data } = await api.post('/newsletter/subscribe', { email });
    return data;
  },
  async getBlogs(params = {}) {
    const { data } = await api.get('/blogs', { params });
    return data.data;
  },
  async getBlogByIdOrSlug(idOrSlug) {
    const { data } = await api.get(`/blogs/${idOrSlug}`);
    return data.data;
  },
};
