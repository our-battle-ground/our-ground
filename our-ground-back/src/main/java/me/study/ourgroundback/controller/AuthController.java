package me.study.ourgroundback.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import me.study.ourgroundback.dto.auth.LoginRequest;
import me.study.ourgroundback.dto.auth.LoginResponse;
import me.study.ourgroundback.dto.auth.SignupRequest;
import me.study.ourgroundback.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    /** POST /api/auth/signup */
    @PostMapping("/signup")
    public ResponseEntity<Map<String, String>> signup(@RequestBody @Valid SignupRequest request) {
        authService.signup(request);
        return ResponseEntity.ok(Map.of("message", "회원가입 성공"));
    }

    /** POST /api/auth/login */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody @Valid LoginRequest request) {
        String token = authService.login(request);
        return ResponseEntity.ok(new LoginResponse(token));
    }
}
