package me.study.ourgroundback.repository;

import me.study.ourgroundback.domain.PubgSeasonStats;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface PubgSeasonStatsMapper {
    void upsert(PubgSeasonStats stats);
    List<PubgSeasonStats> findByAccountIdPlatformSeason(@Param("accountId") String accountId,
                                                         @Param("platform") String platform,
                                                         @Param("seasonId") String seasonId);
}
