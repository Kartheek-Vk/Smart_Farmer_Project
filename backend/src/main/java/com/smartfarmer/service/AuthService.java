package com.smartfarmer.service;

import com.smartfarmer.dto.AuthRequest;
import com.smartfarmer.dto.LoginRequest;
import com.smartfarmer.dto.TokenRefreshRequest;
import com.smartfarmer.dto.UserProfileRequest;
import com.smartfarmer.response.AuthResponse;
import com.smartfarmer.response.ApiResponse;
import com.smartfarmer.entity.User;

public interface AuthService {
    ApiResponse<AuthResponse> register(AuthRequest request);
    ApiResponse<AuthResponse> login(LoginRequest request);
    ApiResponse<AuthResponse> refreshToken(TokenRefreshRequest request);
    ApiResponse<Void> logout(String authHeader);
    ApiResponse<User> getCurrentUser(String email);
    ApiResponse<User> updateProfile(String email, UserProfileRequest request);
}
