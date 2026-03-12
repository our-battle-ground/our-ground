package me.study.ourgroundback.domain;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PubgRankedStats {
    private Long id;
    private String pubgAccountId;
    private String platform;
    private String seasonId;
    private String gameMode;

    private String currentTier;
    private String currentSubTier;
    private int currentRankPoint;
    private String bestTier;
    private String bestSubTier;
    private int bestRankPoint;

    private int roundsPlayed;
    private int wins;
    private int kills;
    private int assists;
    private double damageDealt;
    private double kda;
    private double winRatio;
    private double avgRank;

    private LocalDateTime cachedAt;
}
