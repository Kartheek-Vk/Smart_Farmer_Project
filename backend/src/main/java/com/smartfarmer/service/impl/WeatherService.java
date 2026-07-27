package com.smartfarmer.service.impl;

import com.smartfarmer.dto.weather.WeatherForecastResponse;
import com.smartfarmer.response.ApiResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class WeatherService {
    public ApiResponse<WeatherForecastResponse> getForecast() {
        WeatherForecastResponse data = WeatherForecastResponse.builder()
            .summary("Sunny with brief showers")
            .temperature("28°C")
            .humidity("68%")
            .build();
        return ApiResponse.<WeatherForecastResponse>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("Forecast loaded")
            .data(data)
            .build();
    }

    public ApiResponse<String> getRainfallTrend() {
        return ApiResponse.<String>builder().timestamp(Instant.now()).status(200).message("Rainfall trend loaded").data("Rainfall trend is moderate").build();
    }
}
