package com.tetriz_ai.uptime_monitor.repository;

import com.tetriz_ai.uptime_monitor.entity.HealthCheck;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface HealthCheckRepository extends JpaRepository<HealthCheck,Long> {
    List<HealthCheck> findByMonitoredUrlIdOrderByLastCheckDesc(Long monitoredUrlId);
    List<HealthCheck> findByMonitoredUrlId(Long id);
    }
