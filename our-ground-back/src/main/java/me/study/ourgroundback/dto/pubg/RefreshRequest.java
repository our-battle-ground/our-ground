package me.study.ourgroundback.dto.pubg;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class RefreshRequest {

    @NotBlank(message = "닉네임은 필수입니다.")
    private String nickname;

    @NotBlank(message = "플랫폼은 필수입니다.")
    private String platform;

    @NotBlank(message = "시즌 ID는 필수입니다.")
    private String seasonId;
}
