package me.study.ourgroundback.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.extern.slf4j.Slf4j;
import me.study.ourgroundback.domain.PubgRankedStats;
import me.study.ourgroundback.domain.PubgSeasonStats;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Map;

/**
 * PUBG 공식 API HTTP 클라이언트
 * 참조: https://documentation.pubg.com
 */
@Slf4j
@Service
public class PubgApiClient {

    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public PubgApiClient(RestClient.Builder builder,
                         ObjectMapper objectMapper,
                         @Value("${pubg.api.base-url}") String baseUrl,
                         @Value("${pubg.api.key}") String apiKey) {
        this.restClient = builder
                .baseUrl(baseUrl)
                .defaultHeader("Authorization", "Bearer " + apiKey)
                .defaultHeader("Accept", "application/vnd.api+json")
                .build();
        this.objectMapper = objectMapper;
    }

    /* ──────────────────────────────────────
       1단계: 닉네임 → accountId 조회
    ────────────────────────────────────── */
    public String getAccountId(String platform, String nickname) {
        try {
            String json = restClient.get()
                    .uri("/{platform}/players?filter[playerNames]={name}", platform, nickname)
                    .retrieve()
                    .body(String.class);

            JsonNode data = objectMapper.readTree(json).path("data");
            if (data.isEmpty()) {
                throw new IllegalArgumentException("플레이어를 찾을 수 없습니다: " + nickname);
            }
            return data.get(0).path("id").asText();

        } catch (IllegalArgumentException e) {
            throw e;
        } catch (Exception e) {
            log.error("PUBG 플레이어 조회 실패: platform={}, nickname={}", platform, nickname, e);
            throw new RuntimeException("플레이어를 찾을 수 없습니다: " + nickname);
        }
    }

    /* ──────────────────────────────────────
       2단계: 일반 시즌 스탯 조회
    ────────────────────────────────────── */
    public List<PubgSeasonStats> getSeasonStats(String accountId, String platform, String seasonId) {
        try {
            String json = restClient.get()
                    .uri("/{platform}/players/{accountId}/seasons/{seasonId}",
                            platform, accountId, seasonId)
                    .retrieve()
                    .body(String.class);

            return parseSeasonStats(json, accountId, platform, seasonId);

        } catch (Exception e) {
            log.error("시즌 스탯 조회 실패: accountId={}, seasonId={}", accountId, seasonId, e);
            throw new RuntimeException("시즌 스탯을 불러오지 못했습니다.");
        }
    }

    /* ──────────────────────────────────────
       2단계(병렬): 랭크 스탯 조회
       404 등 오류 시 빈 리스트 반환 (랭크 미플레이 허용)
    ────────────────────────────────────── */
    public List<PubgRankedStats> getRankedStats(String accountId, String platform, String seasonId) {
        try {
            String json = restClient.get()
                    .uri("/{platform}/players/{accountId}/seasons/{seasonId}/ranked",
                            platform, accountId, seasonId)
                    .retrieve()
                    .body(String.class);

            return parseRankedStats(json, accountId, platform, seasonId);

        } catch (Exception e) {
            log.warn("랭크 스탯 없음 (정상): accountId={}, seasonId={} - {}", accountId, seasonId, e.getMessage());
            return List.of();
        }
    }

    /* ──────────────────────────────────────
       파싱: gameModeStats
    ────────────────────────────────────── */
    private List<PubgSeasonStats> parseSeasonStats(String json, String accountId,
                                                    String platform, String seasonId) throws Exception {
        JsonNode gameModeStats = objectMapper.readTree(json)
                .path("data").path("attributes").path("gameModeStats");

        List<PubgSeasonStats> result = new ArrayList<>();
        Iterator<Map.Entry<String, JsonNode>> fields = gameModeStats.fields();

        while (fields.hasNext()) {
            Map.Entry<String, JsonNode> entry = fields.next();
            String mode = entry.getKey();
            JsonNode d = entry.getValue();

            if (d.path("roundsPlayed").asInt() == 0) continue; // 플레이 기록 없음

            result.add(PubgSeasonStats.builder()
                    .pubgAccountId(accountId)
                    .platform(platform)
                    .seasonId(seasonId)
                    .gameMode(mode)
                    .roundsPlayed(d.path("roundsPlayed").asInt())
                    .wins(d.path("wins").asInt())
                    .top10s(d.path("top10s").asInt())
                    .kills(d.path("kills").asInt())
                    .assists(d.path("assists").asInt())
                    .damageDealt(d.path("damageDealt").asDouble())
                    .headshotKills(d.path("headshotKills").asInt())
                    .longestKill(d.path("longestKill").asDouble())
                    .dBnos(d.path("DBNOs").asInt())           // PUBG API는 대문자
                    .timeSurvived(d.path("timeSurvived").asDouble())
                    .walkDistance(d.path("walkDistance").asDouble())
                    .rideDistance(d.path("rideDistance").asDouble())
                    .build());
        }
        return result;
    }

    /* ──────────────────────────────────────
       파싱: rankedGameModeStats
    ────────────────────────────────────── */
    private List<PubgRankedStats> parseRankedStats(String json, String accountId,
                                                    String platform, String seasonId) throws Exception {
        JsonNode rankedStats = objectMapper.readTree(json)
                .path("data").path("attributes").path("rankedGameModeStats");

        List<PubgRankedStats> result = new ArrayList<>();
        Iterator<Map.Entry<String, JsonNode>> fields = rankedStats.fields();

        while (fields.hasNext()) {
            Map.Entry<String, JsonNode> entry = fields.next();
            String mode = entry.getKey();
            JsonNode d = entry.getValue();

            if (d.path("roundsPlayed").asInt() == 0) continue;

            JsonNode currentTier = d.path("currentTier");
            JsonNode bestTier    = d.path("bestTier");

            result.add(PubgRankedStats.builder()
                    .pubgAccountId(accountId)
                    .platform(platform)
                    .seasonId(seasonId)
                    .gameMode(mode)
                    .currentTier(currentTier.path("tier").asText(""))
                    .currentSubTier(currentTier.path("subTier").asText(""))
                    .currentRankPoint(d.path("currentRankPoint").asInt())
                    .bestTier(bestTier.path("tier").asText(""))
                    .bestSubTier(bestTier.path("subTier").asText(""))
                    .bestRankPoint(d.path("bestRankPoint").asInt())
                    .roundsPlayed(d.path("roundsPlayed").asInt())
                    .wins(d.path("wins").asInt())
                    .kills(d.path("kills").asInt())
                    .assists(d.path("assists").asInt())
                    .damageDealt(d.path("damageDealt").asDouble())
                    .kda(d.path("kda").asDouble())
                    .winRatio(d.path("winRatio").asDouble())
                    .avgRank(d.path("avgRank").asDouble())
                    .build());
        }
        return result;
    }
}
