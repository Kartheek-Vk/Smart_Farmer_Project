package com.smartfarmer.service.impl;

import com.smartfarmer.dto.market.MarketResponse;
import com.smartfarmer.response.ApiResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class MarketService {
    public ApiResponse<MarketResponse> getPrices() {
        MarketResponse data = MarketResponse.builder()
            .commodity("Tomato")
            .price("₹32/kg")
            .trend("Rising")
            .build();
        return ApiResponse.<MarketResponse>builder().timestamp(Instant.now()).status(200).message("Prices loaded").data(data).build();
    }

    public ApiResponse<String> getTrend() {
        return ApiResponse.<String>builder().timestamp(Instant.now()).status(200).message("Trend loaded").data("Upward market trend").build();
    }

    public ApiResponse<String> getProfitForecast() {
        return ApiResponse.<String>builder().timestamp(Instant.now()).status(200).message("Profit forecast loaded").data("Forecasted profit is 14% above baseline").build();
    }

    public ApiResponse<String> getReports() {
        return ApiResponse.<String>builder().timestamp(Instant.now()).status(200).message("Report data loaded").data("Weekly report generated").build();
    }
}
