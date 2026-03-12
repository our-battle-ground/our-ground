package me.study.ourgroundback.dto.pubg;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class RefreshResponse {
    private String message;
    private LocalDateTime cachedAt;
}
