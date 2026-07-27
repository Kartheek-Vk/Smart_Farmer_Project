package com.smartfarmer.controller;

import com.smartfarmer.dto.market.MarketResponse;
import com.smartfarmer.response.ApiResponse;
import com.smartfarmer.service.impl.MarketService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/market")
@RequiredArgsConstructor
public class MarketController {
    private final MarketService marketService;

    @GetMapping("/prices")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Get market prices")
    public ResponseEntity<ApiResponse<MarketResponse>> getPrices() {
        return ResponseEntity.ok(marketService.getPrices());
    }

    @GetMapping("/trend")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<String>> getTrend() {
        return ResponseEntity.ok(marketService.getTrend());
    }

    @GetMapping("/profit-forecast")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<String>> getProfitForecast() {
        return ResponseEntity.ok(marketService.getProfitForecast());
    }

    @GetMapping("/reports")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ApiResponse<String>> getReports() {
        return ResponseEntity.ok(marketService.getReports());
    }
}
