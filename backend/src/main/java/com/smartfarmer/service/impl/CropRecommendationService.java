package com.smartfarmer.service.impl;

import com.smartfarmer.dto.crop.CropRecommendationResponse;
import com.smartfarmer.response.ApiResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class CropRecommendationService {
    public ApiResponse<CropRecommendationResponse> getRecommendations() {
        CropRecommendationResponse data = CropRecommendationResponse.builder()
            .crop("Tomato")
            .confidence("High")
            .reason("Soil moisture and temperature fit the crop profile")
            .build();
        return ApiResponse.<CropRecommendationResponse>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("Crop recommendations ready")
            .data(data)
            .build();
    }

    public ApiResponse<String> getIrrigationInsight() {
        return ApiResponse.<String>builder().timestamp(Instant.now()).status(200).message("Irrigation insight ready").data("Water the eastern field at dawn").build();
    }

    public ApiResponse<String> getFertilizerPlan() {
        return ApiResponse.<String>builder().timestamp(Instant.now()).status(200).message("Fertilizer plan ready").data("Apply nitrogen-rich blend in 3 days").build();
    }

    public ApiResponse<String> getSoils() {
        return ApiResponse.<String>builder().timestamp(Instant.now()).status(200).message("Soils loaded").data("Loamy soil with good drainage").build();
    }
}
