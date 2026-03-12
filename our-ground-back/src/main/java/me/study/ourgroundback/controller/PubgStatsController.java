package me.study.ourgroundback.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import me.study.ourgroundback.dto.pubg.RefreshRequest;
import me.study.ourgroundback.dto.pubg.RefreshResponse;
import me.study.ourgroundback.dto.pubg.StatsResponse;
import me.study.ourgroundback.service.PubgStatsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pubg")
@RequiredArgsConstructor
public class PubgStatsController {

    private final PubgStatsService pubgStatsService;

    /**
     * GET /api/pubg/stats?nickname=&platform=&seasonId=
     * 비로그인도 허용
     */
    @GetMapping("/stats")
    public ResponseEntity<StatsResponse> getStats(
            @RequestParam String nickname,
            @RequestParam String platform,
            @RequestParam String seasonId) {

        StatsResponse response = pubgStatsService.getStats(nickname, platform, seasonId);
        return ResponseEntity.ok(response);
    }

    /**
     * POST /api/pubg/refresh
     * 로그인 필요 (SecurityConfig에서 인증 처리)
     */
    @PostMapping("/refresh")
    public ResponseEntity<RefreshResponse> refresh(@RequestBody @Valid RefreshRequest request) {
        RefreshResponse response = pubgStatsService.refreshStats(
                request.getNickname(),
                request.getPlatform(),
                request.getSeasonId());
        return ResponseEntity.ok(response);
    }
}
