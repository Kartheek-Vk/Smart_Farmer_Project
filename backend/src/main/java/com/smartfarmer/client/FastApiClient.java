package com.smartfarmer.client;

import com.smartfarmer.dto.ai.AiRecommendationRequest;
import com.smartfarmer.dto.ai.AiRecommendationResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class FastApiClient {
    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${ai.service.base-url:http://localhost:8000/api}")
    private String baseUrl;

    public AiRecommendationResponse recommend(AiRecommendationRequest request) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity<AiRecommendationRequest> entity = new HttpEntity<>(request, headers);
        ResponseEntity<AiRecommendationResponse> response = restTemplate.postForEntity(baseUrl + "/ai/recommend", entity, AiRecommendationResponse.class);
        return response.getBody();
    }
}
