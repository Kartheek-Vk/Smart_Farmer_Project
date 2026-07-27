package com.smartfarmer.service.impl;

import com.smartfarmer.client.FastApiClient;
import com.smartfarmer.dto.ai.AiRecommendationRequest;
import com.smartfarmer.dto.ai.AiRecommendationResponse;
import com.smartfarmer.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
@RequiredArgsConstructor
public class AiService {
    private final FastApiClient fastApiClient;

    public ApiResponse<AiRecommendationResponse> recommend(AiRecommendationRequest request) {
        AiRecommendationResponse payload = fastApiClient.recommend(request);
        return ApiResponse.<AiRecommendationResponse>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("AI recommendation generated")
            .data(payload)
            .build();
    }
}
