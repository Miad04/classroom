package com.sb.classroom.controller;

import com.sb.classroom.dto.auth.AuthResponse;
import com.sb.classroom.dto.auth.LoginRequest;
import com.sb.classroom.dto.auth.RefreshTokenRequest;
import com.sb.classroom.dto.auth.RegisterRequest;
import com.sb.classroom.exception.DuplicateResourceException;
import com.sb.classroom.exception.ResourceNotFoundException;
import com.sb.classroom.model.RefreshToken;
import com.sb.classroom.model.Role;
import com.sb.classroom.model.User;
import com.sb.classroom.repository.RoleRepository;
import com.sb.classroom.repository.UserRepository;
import com.sb.classroom.security.CustomUserDetails;
import com.sb.classroom.security.CustomUserDetailsService;
import com.sb.classroom.security.JwtService;
import com.sb.classroom.security.RefreshTokenService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final CustomUserDetailsService userDetailsService;

    @PostMapping("/register")
    @Transactional
    public ResponseEntity<?> register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.existsByUsername(request.username())) {
            throw new DuplicateResourceException("Username đã tồn tại");
        }

        if (userRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException("Email đã tồn tại");
        }

        Role userRole = roleRepository.findByName("ROLE_STUDENT")
                .orElseThrow(() -> new ResourceNotFoundException("Role ROLE_STUDENT không tồn tại"));

        var user = User.builder()
                .username(request.username())
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .status(User.UserStatus.ACTIVE)
                .build();

        user.addRole(userRole);
        userRepository.save(user);
        return ResponseEntity.ok("Đăng ký thành công");
    }

    @PostMapping("/login")
    @Transactional
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest request) {
        // Xác thực username và password
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.username(), request.password())
        );
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();

        User user = userRepository.findByUsername(request.username())
                .orElseThrow(() -> new ResourceNotFoundException("User không tồn tại"));

        // Tạo access token và refresh token
        String accessToken = jwtService.generateAccessToken(userDetails);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(user);

        List<String> roles = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .toList();

        return ResponseEntity.ok(new AuthResponse(accessToken, refreshToken.getToken(), roles));
    }

    @PostMapping("/refresh-token")
    @Transactional
    public ResponseEntity<?> refreshToken(@Valid @RequestBody RefreshTokenRequest request) {
        return refreshTokenService.findByToken(request.refreshToken())
                .map(refreshTokenService::verifyExpiration)
                .map(token -> {
                    CustomUserDetails userDetails = (CustomUserDetails) userDetailsService.loadUserByUsername(token.getUser().getUsername());
                    String newAccessToken = jwtService.generateAccessToken(userDetails);
                    List<String> roles = userDetails.getAuthorities().stream()
                            .map(GrantedAuthority::getAuthority)
                            .toList();
                    return ResponseEntity.ok(new AuthResponse(newAccessToken, token.getToken(), roles));
                })
                .orElseThrow(() -> new IllegalArgumentException("Refresh token không hợp lệ"));
    }

    @PostMapping("/logout")
    @Transactional
    public ResponseEntity<?> logout(@Valid @RequestBody RefreshTokenRequest request) {
        return refreshTokenService.findByToken(request.refreshToken())
                .map(token -> {
                    refreshTokenService.deleteByUser(token.getUser());
                    return ResponseEntity.ok("Đăng xuất thành công");
                })
                .orElseThrow(() -> new IllegalArgumentException("Refresh token không hợp lệ"));
    }
}
