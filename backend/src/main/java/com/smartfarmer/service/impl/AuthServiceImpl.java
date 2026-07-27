package com.smartfarmer.service.impl;

import com.smartfarmer.constants.Role;
import com.smartfarmer.dto.AuthRequest;
import com.smartfarmer.dto.LoginRequest;
import com.smartfarmer.dto.TokenRefreshRequest;
import com.smartfarmer.dto.UserProfileRequest;
import com.smartfarmer.entity.User;
import com.smartfarmer.exception.DuplicateResourceException;
import com.smartfarmer.exception.ResourceNotFoundException;
import com.smartfarmer.jwt.JwtTokenProvider;
import com.smartfarmer.repository.UserRepository;
import com.smartfarmer.response.ApiResponse;
import com.smartfarmer.response.AuthResponse;
import com.smartfarmer.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @Override
    @Transactional
    public ApiResponse<AuthResponse> register(AuthRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already registered");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail().toLowerCase());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPhoneNumber(request.getPhoneNumber());
        user.setFarmName(request.getFarmName());
        user.setLocation(request.getLocation());
        user.setRole(Role.FARMER);
        userRepository.save(user);

        return buildAuthResponse(user, "User registered successfully");
    }

    @Override
    @Transactional(readOnly = true)
    public ApiResponse<AuthResponse> login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail().toLowerCase())
            .orElseThrow(() -> new ResourceNotFoundException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new ResourceNotFoundException("Invalid credentials");
        }

        return buildAuthResponse(user, "Login successful");
    }

    @Override
    public ApiResponse<AuthResponse> refreshToken(TokenRefreshRequest request) {
        if (!jwtTokenProvider.validateToken(request.getRefreshToken())) {
            throw new ResourceNotFoundException("Refresh token is invalid");
        }
        String email = jwtTokenProvider.getEmailFromToken(request.getRefreshToken());
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return buildAuthResponse(user, "Token refreshed successfully");
    }

    @Override
    public ApiResponse<Void> logout(String authHeader) {
        return ApiResponse.<Void>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("Logout successful")
            .path("/api/auth/logout")
            .build();
    }

    @Override
    public ApiResponse<User> getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return ApiResponse.<User>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("Profile loaded")
            .data(user)
            .build();
    }

    @Override
    @Transactional
    public ApiResponse<User> updateProfile(String email, UserProfileRequest request) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail().toLowerCase());
        user.setPhoneNumber(request.getPhoneNumber());
        user.setFarmName(request.getFarmName());
        user.setLocation(request.getLocation());
        userRepository.save(user);
        return ApiResponse.<User>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("Profile updated")
            .data(user)
            .build();
    }

    private ApiResponse<AuthResponse> buildAuthResponse(User user, String message) {
        String accessToken = jwtTokenProvider.generateAccessToken(user);
        String refreshToken = jwtTokenProvider.generateRefreshToken(user);
        AuthResponse payload = AuthResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .email(user.getEmail())
            .fullName(user.getFullName())
            .role(user.getRole().name())
            .build();
        return ApiResponse.<AuthResponse>builder()
            .timestamp(Instant.now())
            .status(200)
            .message(message)
            .data(payload)
            .build();
    }
}
