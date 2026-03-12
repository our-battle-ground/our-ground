-- 데이터베이스 생성 (없을 경우)
CREATE DATABASE IF NOT EXISTS pubg_tracker
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE pubg_tracker;

-- 유저
CREATE TABLE IF NOT EXISTS users (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    email      VARCHAR(255) NOT NULL,
    nickname   VARCHAR(50)  NOT NULL,
    password   VARCHAR(255) NOT NULL,
    created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email    (email),
    UNIQUE KEY uq_users_nickname (nickname)
);

-- PUBG 플레이어 기본 정보 캐시
CREATE TABLE IF NOT EXISTS pubg_players (
    id              BIGINT       NOT NULL AUTO_INCREMENT,
    pubg_account_id VARCHAR(64)  NOT NULL,
    pubg_nickname   VARCHAR(64)  NOT NULL,
    platform        VARCHAR(20)  NOT NULL,
    cached_at       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_pubg_players (pubg_account_id, platform)
);

-- 일반 시즌 스탯 캐시
CREATE TABLE IF NOT EXISTS pubg_season_stats (
    id              BIGINT       NOT NULL AUTO_INCREMENT,
    pubg_account_id VARCHAR(64)  NOT NULL,
    platform        VARCHAR(20)  NOT NULL,
    season_id       VARCHAR(64)  NOT NULL,
    game_mode       VARCHAR(20)  NOT NULL,

    rounds_played   INT          NOT NULL DEFAULT 0,
    wins            INT          NOT NULL DEFAULT 0,
    top10s          INT          NOT NULL DEFAULT 0,
    kills           INT          NOT NULL DEFAULT 0,
    assists         INT          NOT NULL DEFAULT 0,
    damage_dealt    DOUBLE       NOT NULL DEFAULT 0,
    headshot_kills  INT          NOT NULL DEFAULT 0,
    longest_kill    DOUBLE       NOT NULL DEFAULT 0,
    d_bnos          INT          NOT NULL DEFAULT 0,
    time_survived   DOUBLE       NOT NULL DEFAULT 0,
    walk_distance   DOUBLE       NOT NULL DEFAULT 0,
    ride_distance   DOUBLE       NOT NULL DEFAULT 0,

    cached_at       DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_season_stats (pubg_account_id, platform, season_id, game_mode),
    FOREIGN KEY fk_season_player (pubg_account_id, platform)
        REFERENCES pubg_players (pubg_account_id, platform)
);

-- 랭크 시즌 스탯 캐시
CREATE TABLE IF NOT EXISTS pubg_ranked_stats (
    id                  BIGINT      NOT NULL AUTO_INCREMENT,
    pubg_account_id     VARCHAR(64) NOT NULL,
    platform            VARCHAR(20) NOT NULL,
    season_id           VARCHAR(64) NOT NULL,
    game_mode           VARCHAR(20) NOT NULL,

    current_tier        VARCHAR(20) NOT NULL DEFAULT '',
    current_sub_tier    VARCHAR(5)  NOT NULL DEFAULT '',
    current_rank_point  INT         NOT NULL DEFAULT 0,
    best_tier           VARCHAR(20) NOT NULL DEFAULT '',
    best_sub_tier       VARCHAR(5)  NOT NULL DEFAULT '',
    best_rank_point     INT         NOT NULL DEFAULT 0,

    rounds_played       INT         NOT NULL DEFAULT 0,
    wins                INT         NOT NULL DEFAULT 0,
    kills               INT         NOT NULL DEFAULT 0,
    assists             INT         NOT NULL DEFAULT 0,
    damage_dealt        DOUBLE      NOT NULL DEFAULT 0,
    kda                 DOUBLE      NOT NULL DEFAULT 0,
    win_ratio           DOUBLE      NOT NULL DEFAULT 0,
    avg_rank            DOUBLE      NOT NULL DEFAULT 0,

    cached_at           DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_ranked_stats (pubg_account_id, platform, season_id, game_mode),
    FOREIGN KEY fk_ranked_player (pubg_account_id, platform)
        REFERENCES pubg_players (pubg_account_id, platform)
);
