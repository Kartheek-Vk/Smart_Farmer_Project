package com.smartfarmer.service.impl;

import com.smartfarmer.dto.dashboard.DashboardOverviewResponse;
import com.smartfarmer.response.ApiResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class DashboardService {
    public ApiResponse<DashboardOverviewResponse> getOverview() {
        DashboardOverviewResponse data = DashboardOverviewResponse.builder()
            .metrics("73% crop health")
            .weather("Clear skies with moderate wind")
            .activity("Irrigation scheduled for 2 fields")
            .alerts("3 alerts require attention")
            .build();
        return ApiResponse.<DashboardOverviewResponse>builder()
            .timestamp(Instant.now())
            .status(200)
            .message("Dashboard loaded")
            .data(data)
            .build();
    }
}
