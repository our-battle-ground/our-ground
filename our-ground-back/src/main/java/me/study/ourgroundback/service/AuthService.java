package me.study.ourgroundback.service;

import lombok.RequiredArgsConstructor;
import me.study.ourgroundback.config.JwtUtil;
import me.study.ourgroundback.domain.User;
import me.study.ourgroundback.dto.auth.LoginRequest;
import me.study.ourgroundback.dto.auth.SignupRequest;
import me.study.ourgroundback.repository.UserMapper;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserMapper userMapper;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    /** 회원가입 */
    @Transactional
    public void signup(SignupRequest request) {
        if (userMapper.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("이미 사용 중인 이메일입니다.");
        }

        User user = User.builder()
                .email(request.getEmail())
                .nickname(request.getNickname())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        userMapper.insert(user);
    }

    /** 로그인 → accessToken 반환 */
    public String login(LoginRequest request) {
        User user = userMapper.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("이메일 또는 비밀번호가 올바르지 않습니다."));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new IllegalArgumentException("이메일 또는 비밀번호가 올바르지 않습니다.");
        }

        return jwtUtil.generateToken(user);
    }
}
