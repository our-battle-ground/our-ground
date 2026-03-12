package me.study.ourgroundback.domain;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PubgSeasonStats {
    private Long id;
    private String pubgAccountId;
    private String platform;
    private String seasonId;
    private String gameMode;

    private int roundsPlayed;
    private int wins;
    private int top10s;
    private int kills;
    private int assists;
    private double damageDealt;
    private int headshotKills;
    private double longestKill;
    private int dBnos;
    private double timeSurvived;
    private double walkDistance;
    private double rideDistance;

    private LocalDateTime cachedAt;
}
