package com.smartfarmer.controller;

import com.smartfarmer.dto.weather.WeatherForecastResponse;
import com.smartfarmer.response.ApiResponse;
import com.smartfarmer.service.impl.WeatherService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/weather")
@RequiredArgsConstructor
public class WeatherController {
    private final WeatherService weatherService;

    @GetMapping("/forecast")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Get weather forecast")
    public ResponseEntity<ApiResponse<WeatherForecastResponse>> getForecast() {
        return ResponseEntity.ok(weatherService.getForecast());
    }

    @GetMapping("/rainfall-trend")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<String>> getRainfallTrend() {
        return ResponseEntity.ok(weatherService.getRainfallTrend());
    }
}
