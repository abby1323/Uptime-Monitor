package com.tetriz_ai.uptime_monitor.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class UrlResponse {
    private Long id;
    private String name;
    private LocalDateTime createdAt;
}
