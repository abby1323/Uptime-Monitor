package com.tetriz_ai.uptime_monitor.dto;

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
    private boolean isUp;
    private LocalDateTime lastCheck;
    private LocalDateTime createdAt;
    private String errorMessage;
}
