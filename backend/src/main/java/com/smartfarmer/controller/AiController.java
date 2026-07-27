package com.smartfarmer.controller;

import com.smartfarmer.dto.ai.AiRecommendationRequest;
import com.smartfarmer.dto.ai.AiRecommendationResponse;
import com.smartfarmer.response.ApiResponse;
import com.smartfarmer.service.impl.AiService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {
    private final AiService aiService;

    @PostMapping("/recommend")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Send a request to the FastAPI AI service")
    public ResponseEntity<ApiResponse<AiRecommendationResponse>> recommend(@Valid @RequestBody AiRecommendationRequest request) {
        return ResponseEntity.ok(aiService.recommend(request));
    }
}
