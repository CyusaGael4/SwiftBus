import http, { cachedGet } from './http.js';

// Booking lists are cached briefly like every other admin GET, so returning to
// the page paints from the last response while a fresh copy loads behind it.
// Mutations invalidate the cache in the http interceptor.
export const bookingsApi = {
  list: (params) =>
    cachedGet('/bookings', { params }).then((response) => response.data),
  get: (reference) =>
    http.get(`/bookings/${reference}`).then((response) => response.data),
};
