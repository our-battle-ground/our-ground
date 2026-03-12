package me.study.ourgroundback.repository;

import me.study.ourgroundback.domain.PubgRankedStats;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface PubgRankedStatsMapper {
    void upsert(PubgRankedStats stats);
    List<PubgRankedStats> findByAccountIdPlatformSeason(@Param("accountId") String accountId,
                                                         @Param("platform") String platform,
                                                         @Param("seasonId") String seasonId);
}
