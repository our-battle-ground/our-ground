import axios from 'axios';

/**
 * PubgAPI — PUBG 공식 API 직접 호출 (시즌 목록 등)
 */
class PubgAPI {
  constructor() {
    this.client = axios.create({
      baseURL: import.meta.env.VITE_PUBG_API_URL,
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_PUBG_API_KEY}`,
        Accept: 'application/vnd.api+json',
      },
    });
  }

  /** 플랫폼의 시즌 목록 조회 */
  async getSeasons(platform = 'steam') {
    const res = await this.client.get(`/${platform}/seasons`);
    return res.data;
  }
}

export default new PubgAPI();
