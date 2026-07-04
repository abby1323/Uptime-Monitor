package com.tetriz_ai.uptime_monitor.repository;

import com.tetriz_ai.uptime_monitor.entity.MonitoredUrl;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MonitoredUrlRepository extends JpaRepository<MonitoredUrl,Long> {
}
