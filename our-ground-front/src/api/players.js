import pubgAPI from './index';

/**
 * PlayersAPI — PUBG 공식 API 플레이어 관련 호출
 */
class PlayersAPI {
  /** 닉네임으로 플레이어 정보 조회 */
  async getPlayerByName(platform, nickname) {
    const res = await pubgAPI.client.get(
      `/${platform}/players?filter[playerNames]=${encodeURIComponent(nickname)}`
    );
    return res.data;
  }
}

export default new PlayersAPI();
