package com.smartfarmer.service.impl;

import com.smartfarmer.dto.notification.NotificationResponse;
import com.smartfarmer.response.ApiResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class NotificationService {
    public ApiResponse<NotificationResponse> getNotifications() {
        NotificationResponse data = NotificationResponse.builder()
            .message("Pest risk is increasing in field B")
            .severity("high")
            .build();
        return ApiResponse.<NotificationResponse>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("Notifications loaded")
            .data(data)
            .build();
    }
}
