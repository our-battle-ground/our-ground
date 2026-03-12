package me.study.ourgroundback.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import me.study.ourgroundback.domain.PubgPlayer;
import me.study.ourgroundback.domain.PubgRankedStats;
import me.study.ourgroundback.domain.PubgSeasonStats;
import me.study.ourgroundback.dto.pubg.RefreshResponse;
import me.study.ourgroundback.dto.pubg.StatsResponse;
import me.study.ourgroundback.repository.PubgPlayerMapper;
import me.study.ourgroundback.repository.PubgRankedStatsMapper;
import me.study.ourgroundback.repository.PubgSeasonStatsMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
public class PubgStatsService {

    private final PubgPlayerMapper      playerMapper;
    private final PubgSeasonStatsMapper seasonMapper;
    private final PubgRankedStatsMapper rankedMapper;
    private final PubgApiClient         pubgApiClient;

    /* ──────────────────────────────────────
       GET /api/pubg/stats
       캐시 HIT → DB 반환 / MISS → API 호출 후 저장
    ────────────────────────────────────── */
    public StatsResponse getStats(String nickname, String platform, String seasonId) {

        Optional<PubgPlayer> playerOpt = playerMapper.findByNicknameAndPlatform(nickname, platform);

        if (playerOpt.isPresent()) {
            PubgPlayer player = playerOpt.get();
            List<PubgSeasonStats> seasonStats =
                    seasonMapper.findByAccountIdPlatformSeason(player.getPubgAccountId(), platform, seasonId);

            if (!seasonStats.isEmpty()) {
                // 캐시 HIT
                List<PubgRankedStats> rankedStats =
                        rankedMapper.findByAccountIdPlatformSeason(player.getPubgAccountId(), platform, seasonId);
                log.debug("캐시 HIT: {}/{}", nickname, seasonId);
                return new StatsResponse(player, seasonStats, rankedStats);
            }

            // 플레이어는 알지만 해당 시즌 데이터 없음 → API에서 스탯만 가져오기
            log.debug("플레이어 캐시 있음, 시즌 데이터 없음: {}/{}", nickname, seasonId);
            fetchAndSaveStats(player.getPubgAccountId(), platform, seasonId);

        } else {
            // 플레이어 자체가 처음 → accountId 조회 포함 전체 fetch
            log.debug("캐시 MISS (신규 플레이어): {}", nickname);
            String accountId = pubgApiClient.getAccountId(platform, nickname);

            playerMapper.upsert(PubgPlayer.builder()
                    .pubgAccountId(accountId)
                    .pubgNickname(nickname)
                    .platform(platform)
                    .build());

            fetchAndSaveStats(accountId, platform, seasonId);
        }

        // DB에서 최신 데이터 조회 후 반환
        PubgPlayer player = playerMapper.findByNicknameAndPlatform(nickname, platform)
                .orElseThrow(() -> new RuntimeException("플레이어 정보 저장 실패"));
        List<PubgSeasonStats> seasonStats =
                seasonMapper.findByAccountIdPlatformSeason(player.getPubgAccountId(), platform, seasonId);
        List<PubgRankedStats> rankedStats =
                rankedMapper.findByAccountIdPlatformSeason(player.getPubgAccountId(), platform, seasonId);

        return new StatsResponse(player, seasonStats, rankedStats);
    }

    /* ──────────────────────────────────────
       POST /api/pubg/refresh  (로그인 필요)
       캐시 무시하고 항상 PUBG API 강제 호출
    ────────────────────────────────────── */
    public RefreshResponse refreshStats(String nickname, String platform, String seasonId) {
        String accountId = pubgApiClient.getAccountId(platform, nickname);

        // 플레이어 정보 갱신
        playerMapper.upsert(PubgPlayer.builder()
                .pubgAccountId(accountId)
                .pubgNickname(nickname)
                .platform(platform)
                .build());

        fetchAndSaveStats(accountId, platform, seasonId);

        PubgPlayer updated = playerMapper.findByNicknameAndPlatform(nickname, platform)
                .orElseThrow();

        return new RefreshResponse("갱신 완료", updated.getCachedAt());
    }

    /* ──────────────────────────────────────
       내부: PUBG API → DB UPSERT
       시즌 스탯 / 랭크 스탯 순차 처리
       (랭크 스탯은 오류 발생 시 무시)
    ────────────────────────────────────── */
    private void fetchAndSaveStats(String accountId, String platform, String seasonId) {
        // 일반 시즌 스탯
        List<PubgSeasonStats> seasonStats =
                pubgApiClient.getSeasonStats(accountId, platform, seasonId);
        seasonStats.forEach(seasonMapper::upsert);

        // 랭크 스탯 (squad / squad-fpp 전용, 미플레이 시 빈 리스트)
        List<PubgRankedStats> rankedStats =
                pubgApiClient.getRankedStats(accountId, platform, seasonId);
        rankedStats.forEach(rankedMapper::upsert);
    }
}
