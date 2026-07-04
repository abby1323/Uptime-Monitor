package com.tetriz_ai.uptime_monitor.entity;


import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "monitored_url")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MonitoredUrl {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(updatable = false,nullable = false)
    private Long id;

    @Column(name = "name",nullable = false)
    private String name;

    @Column(name = "url", unique = true,nullable = false)
    private String monitoredURL;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @OneToMany(mappedBy = "monitoredURL",
                cascade = CascadeType.ALL,
                orphanRemoval = true)
    private List<HealthCheck> healthChecks;

    @PrePersist
    void onCreate(){
        this.createdAt = LocalDateTime.now();
    }
}
