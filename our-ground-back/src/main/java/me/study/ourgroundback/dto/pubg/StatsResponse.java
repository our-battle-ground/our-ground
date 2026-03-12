package me.study.ourgroundback.dto.pubg;

import lombok.AllArgsConstructor;
import lombok.Data;
import me.study.ourgroundback.domain.PubgPlayer;
import me.study.ourgroundback.domain.PubgRankedStats;
import me.study.ourgroundback.domain.PubgSeasonStats;

import java.util.List;

@Data
@AllArgsConstructor
public class StatsResponse {
    private PubgPlayer player;
    private List<PubgSeasonStats> seasonStats;
    private List<PubgRankedStats> rankedStats;
}
