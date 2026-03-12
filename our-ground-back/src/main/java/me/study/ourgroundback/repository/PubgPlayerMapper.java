package me.study.ourgroundback.repository;

import me.study.ourgroundback.domain.PubgPlayer;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.Optional;

@Mapper
public interface PubgPlayerMapper {
    void upsert(PubgPlayer player);
    Optional<PubgPlayer> findByNicknameAndPlatform(@Param("nickname") String nickname,
                                                    @Param("platform") String platform);
    Optional<PubgPlayer> findByAccountIdAndPlatform(@Param("accountId") String accountId,
                                                     @Param("platform") String platform);
}
