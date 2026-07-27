package com.smartfarmer.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI smartFarmerOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("Smart Farmer AI API")
                .description("Production-ready backend for Smart Farmer AI")
                .version("1.0.0"));
    }
}
