package com.tetriz_ai.uptime_monitor.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class HealthCheckResponse {
    private Long urlId;
    private String url;
    private int statusCode;
    private Long responseTime;
    @JsonProperty("isUp")
    private boolean up;
    private LocalDateTime lastCheck;
    private LocalDateTime createdAt;
    private String errorMessage;
}
