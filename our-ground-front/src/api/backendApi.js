import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// 요청 인터셉터 — 로그인 상태면 Authorization 헤더 추가
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 응답 인터셉터 — 401 시 인증 정보 초기화
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      useAuthStore.getState().clearAuth();
    }
    return Promise.reject(err);
  }
);

/* ───────── Auth ───────── */
export const authAPI = {
  signup: (data) => api.post('/api/auth/signup', data),
  login: (data) => api.post('/api/auth/login', data),
};

/* ───────── PUBG Stats ───────── */
export const pubgStatsAPI = {
  /** GET /api/pubg/stats?nickname=&platform=&seasonId= */
  getStats: (params) => api.get('/api/pubg/stats', { params }),
  /** POST /api/pubg/refresh — 로그인 필요 */
  refresh: (data) => api.post('/api/pubg/refresh', data),
};

export default api;
