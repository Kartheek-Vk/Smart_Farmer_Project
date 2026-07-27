package com.smartfarmer.controller;

import com.smartfarmer.dto.crop.CropRecommendationResponse;
import com.smartfarmer.response.ApiResponse;
import com.smartfarmer.service.impl.CropRecommendationService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/crops")
@RequiredArgsConstructor
public class CropController {
    private final CropRecommendationService cropRecommendationService;

    @GetMapping("/recommendations")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Get crop recommendations")
    public ResponseEntity<ApiResponse<CropRecommendationResponse>> getRecommendations() {
        return ResponseEntity.ok(cropRecommendationService.getRecommendations());
    }

    @GetMapping("/irrigation-insight")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<String>> getIrrigationInsight() {
        return ResponseEntity.ok(cropRecommendationService.getIrrigationInsight());
    }

    @GetMapping("/fertilizer-plan")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<String>> getFertilizerPlan() {
        return ResponseEntity.ok(cropRecommendationService.getFertilizerPlan());
    }

    @GetMapping("/soils")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<String>> getSoils() {
        return ResponseEntity.ok(cropRecommendationService.getSoils());
    }
}
