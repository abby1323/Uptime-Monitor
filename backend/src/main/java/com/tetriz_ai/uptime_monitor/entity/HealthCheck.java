package com.tetriz_ai.uptime_monitor.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "health_check")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HealthCheck {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Integer statusCode;

    private Long responseTimeMs;

    private Boolean isUp;

    private LocalDateTime lastCheck;

    private String errorMessage;

    @ManyToOne(fetch = FetchType.LAZY)
    private MonitoredUrl monitoredUrl;
}
