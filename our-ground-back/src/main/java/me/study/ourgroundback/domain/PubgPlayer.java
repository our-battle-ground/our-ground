package me.study.ourgroundback.domain;

import lombok.*;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PubgPlayer {
    private Long id;
    private String pubgAccountId;
    private String pubgNickname;
    private String platform;
    private LocalDateTime cachedAt;
}
