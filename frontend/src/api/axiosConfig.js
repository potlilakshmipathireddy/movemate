
import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Separate Axios instance for refresh requests.
// This prevents the refresh request from triggering the same interceptor.
const refreshApi = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach access token to every normal API request.
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Refresh queue management.
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve(token);
    }
  });

  failedQueue = [];
};

const clearAuthData = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
};

const redirectToLogin = () => {
  clearAuthData();

  if (window.location.pathname !== '/login') {
    window.location.href = '/login';
  }
};

// Automatically refresh expired access tokens.
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Never refresh login or refresh-token requests.
    const requestUrl = originalRequest.url || '';

    const isAuthRequest =
      requestUrl.includes('/auth/generateToken') ||
      requestUrl.includes('/auth/addNewUser') ||
      requestUrl.includes('/auth/refreshToken') ||
      requestUrl.includes('/auth/verify');

    if (isAuthRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    // If refresh is already running, wait for its result.
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((newToken) => {
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;

          return api(originalRequest);
        })
        .catch((refreshError) => {
          return Promise.reject(refreshError);
        });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    const refreshToken = localStorage.getItem('refreshToken');

    if (!refreshToken) {
      isRefreshing = false;
      processQueue(error, null);
      redirectToLogin();

      return Promise.reject(error);
    }

    try {
      // Call backend refresh endpoint.
      const response = await refreshApi.post(
        '/auth/refreshToken',
        {
          refreshToken: refreshToken,
        }
      );

      const newAccessToken =
        response.data.accessToken || response.data.token;

      const newRefreshToken =
        response.data.refreshToken || refreshToken;

      if (!newAccessToken) {
        throw new Error('New access token was not returned by server');
      }

      // Save new tokens.
      localStorage.setItem('accessToken', newAccessToken);
      localStorage.setItem('refreshToken', newRefreshToken);

      // Update default authorization header.
      api.defaults.headers.common.Authorization =
        `Bearer ${newAccessToken}`;

      // Release queued requests.
      processQueue(null, newAccessToken);

      // Retry original request.
      originalRequest.headers = originalRequest.headers || {};
      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      return api(originalRequest);

    } catch (refreshError) {
      processQueue(refreshError, null);
      redirectToLogin();

      return Promise.reject(refreshError);

    } finally {
      isRefreshing = false;
    }
  }
);

export default api;


// ======================================
// AUTH SERVICE
// ======================================

export const authService = {
  register: (data) => api.post('/auth/addNewUser', data),

  login: (data) => api.post('/auth/generateToken', data),

  logout: (data) => api.post('/auth/logout', data),

  refreshToken: (data) => refreshApi.post('/auth/refreshToken', data),

  verifyEmail: (token) =>
    api.get(`/auth/verify?token=${encodeURIComponent(token)}`),

  forgotPassword: (data) => api.post('/auth/forgotPassword', data),

  resetPassword: (data) => api.put('/auth/resetPassword', data),

  changePassword: (data) => api.put('/auth/changePassword', data),

  getBasicInfo: () => api.get('/auth/user/basicinfo'),

  createProfile: (data) => api.post('/auth/user/createProfile', data),

  getProfile: () => api.get('/auth/user/getProfile'),

  updateProfile: (data) => api.put('/auth/user/updateProfile', data),
};


// ======================================
// ACCOMMODATION SERVICE
// ======================================

export const accommodationService = {
  getAll: () => api.get('/api/accommodations'),

  getById: (id) => api.get(`/api/accommodations/${id}`),

  getMy: () => api.get('/api/accommodations/my'),

  create: (data) => api.post('/api/accommodations', data),

  update: (id, data) => api.put(`/api/accommodations/${id}`, data),

  delete: (id) => api.delete(`/api/accommodations/${id}`),

  getLatest: () => api.get('/api/accommodations/latest'),

  getByCity: (city) =>
    api.get(`/api/accommodations/city/${encodeURIComponent(city)}`),

  getByGender: (gender) =>
    api.get(`/api/accommodations/gender/${encodeURIComponent(gender)}`),

  getByRoomType: (type) =>
    api.get(`/api/accommodations/roomType/${encodeURIComponent(type)}`),

  getByType: (type) =>
    api.get(`/api/accommodations/type/${encodeURIComponent(type)}`),

  getByRentRange: (min, max) =>
    api.get('/api/accommodations/rent', {
      params: { minRent: min, maxRent: max },
    }),

  searchByArea: (area) =>
    api.get(`/api/accommodations/area/${encodeURIComponent(area)}`),

  searchByCityAndArea: (city, area) =>
    api.get('/api/accommodations/search', {
      params: { city, area },
    }),

  getPaged: (page, size, sortBy, direction) =>
    api.get('/api/accommodations/page', {
      params: { page, size, sortBy, direction },
    }),
};


// ======================================
// ROOMMATE SERVICE
// ======================================

export const roommateService = {
  getAll: (page = 0, size = 10) =>
    api.get('/roommate/all', { params: { page, size } }),

  getById: (id) => api.get(`/roommate/${id}`),

  getMy: () => api.get('/roommate/my'),

  add: (data) => api.post('/roommate/add', data),

  update: (id, data) => api.put(`/roommate/update/${id}`, data),

  delete: (id) => api.delete(`/roommate/delete/${id}`),

  deleteAll: () => api.delete('/roommate/delete/my'),

  getLatest: () => api.get('/roommate/latest'),

  getCount: () => api.get('/roommate/count'),

  searchByCity: (city) =>
    api.get('/roommate/search/city', { params: { city } }),

  searchByArea: (area) =>
    api.get('/roommate/search/area', { params: { area } }),

  searchByGender: (gender) =>
    api.get('/roommate/search/gender', { params: { gender } }),

  searchByOccupation: (occ) =>
    api.get('/roommate/search/occupation', {
      params: { occupation: occ },
    }),

  searchByFood: (food) =>
    api.get('/roommate/search/food', {
      params: { foodPreference: food },
    }),

  searchByBudget: (min, max) =>
    api.get('/roommate/search/budget', { params: { min, max } }),

  searchBudgetLess: (budget) =>
    api.get('/roommate/search/budget/less', {
      params: { budget },
    }),

  searchBudgetGreater: (budget) =>
    api.get('/roommate/search/budget/greater', {
      params: { budget },
    }),
};


// ======================================
// DASHBOARD SERVICE
// ======================================

export const dashboardService = {
  get: () => api.get('/dashboard/home'),
};


// ======================================
// TRIP SERVICE
// ======================================

export const tripService = {
  getAll: (page = 0, size = 10) =>
    api.get('/api/trips', { params: { page, size } }),

  getMy: () => api.get('/api/trips/my-trips'),

  getById: (id) => api.get(`/api/trips/${id}`),

  create: (data) => api.post('/api/trips', data),

  aiGenerate: (data) => api.post('/api/trips/ai-generate', data),

  update: (id, data) => api.put(`/api/trips/${id}`, data),

  delete: (id) => api.delete(`/api/trips/${id}`),

  search: (dest) =>
    api.get('/api/trips/search', { params: { destination: dest } }),

  getByCategory: (cat) =>
    api.get(`/api/trips/category/${encodeURIComponent(cat)}`),

  getExpenses: (tripId) =>
    api.get(`/api/expenses/trip/${tripId}`),

  getItineraries: (tripId) =>
    api.get(`/api/itineraries/trip/${tripId}`),

  addItineraryItem: (itemData) =>
    api.post('/api/itineraries', itemData),

  deleteItineraryItem: (itemId) =>
    api.delete(`/api/itineraries/${itemId}`),
};


// ======================================
// CITY EXPLORER SERVICE
// ======================================

export const cityService = {
  getOverview: (city) =>
    api.get(`/api/city-explorer/overview/${encodeURIComponent(city)}`),

  getAttractions: (city) =>
    api.get('/api/city-explorer/attractions', { params: { city } }),

  getAttractionById: (id) =>
    api.get(`/api/city-explorer/attraction/${id}`),

  getByCategory: (city, category) =>
    api.get('/api/city-explorer/attractions/category', {
      params: { city, category },
    }),

  getTopRated: (city) =>
    api.get('/api/city-explorer/attractions/top', {
      params: { city },
    }),

  filter: (data, page = 0, size = 10) =>
    api.post(
      `/api/city-explorer/attractions/filter?page=${page}&size=${size}`,
      data
    ),
};


// ======================================
// GUIDE SERVICE
// ======================================

export const guideService = {
  getAll: () => api.get('/api/guides'),

  create: (data) => api.post('/api/guides', data),

  update: (id, data) => api.put(`/api/guides/${id}`, data),

  delete: (id) => api.delete(`/api/guides/${id}`),

  getById: (id) => api.get(`/api/guides/${id}`),

  searchByCity: (city) =>
    api.get('/api/guides/search', { params: { city } }),

  getRecommended: (city, lang, budget) => {
    const params = { city };

    if (lang) params.preferredLanguage = lang;
    if (budget) params.maxBudget = budget;

    return api.get('/api/guides/ai-recommendations', { params });
  },

  filter: (data, page = 0, size = 10) =>
    api.post(`/api/guides/filter?page=${page}&size=${size}`, data),

  createBooking: (data) =>
    api.post('/api/guide-bookings', data),

  getMyBookings: () =>
    api.get('/api/guide-bookings/my'),

  getBookingById: (id) =>
    api.get(`/api/guide-bookings/${id}`),

  confirmBooking: (id) =>
    api.put(`/api/guide-bookings/${id}/confirm`),

  cancelBooking: (id) =>
    api.put(`/api/guide-bookings/${id}/cancel`),

  completeBooking: (id) =>
    api.put(`/api/guide-bookings/${id}/complete`),

  addReview: (data) =>
    api.post('/api/guide-bookings/reviews', data),
};


// ======================================
// REVIEW SERVICE
// ======================================

export const reviewService = {
  add: (data) => api.post('/api/reviews', data),

  getByTarget: (targetId) =>
    api.get(`/api/reviews/target/${targetId}`),
};


// ======================================
// SAVED PLACE SERVICE
// ======================================

export const savedPlaceService = {
  getAll: () => api.get('/api/saved-places'),

  save: (data) => api.post('/api/saved-places', data),

  remove: (id) => api.delete(`/api/saved-places/${id}`),
};


// ======================================
// SETTINGS SERVICE
// ======================================

export const settingsService = {
  get: (userId) => api.get(`/api/settings/${userId}`),

  update: (userId, data) =>
    api.put(`/api/settings/${userId}`, data),

  changePassword: (userId, data) =>
    api.put(`/api/settings/${userId}/password`, data),
};
