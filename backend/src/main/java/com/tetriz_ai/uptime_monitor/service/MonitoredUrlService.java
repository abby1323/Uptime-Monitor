package com.tetriz_ai.uptime_monitor.service;

import com.tetriz_ai.uptime_monitor.dto.HealthCheckResponse;
import com.tetriz_ai.uptime_monitor.dto.UrlRequest;
import com.tetriz_ai.uptime_monitor.dto.UrlResponse;
import com.tetriz_ai.uptime_monitor.entity.HealthCheck;
import com.tetriz_ai.uptime_monitor.entity.MonitoredUrl;
import com.tetriz_ai.uptime_monitor.repository.HealthCheckRepository;
import com.tetriz_ai.uptime_monitor.repository.MonitoredUrlRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class MonitoredUrlService {

    private final WebClient webClient;
    private final HealthCheckRepository healthCheckRepository;
    private final MonitoredUrlRepository monitoredUrlRepository;

    public Mono<?> checkUrl(MonitoredUrl monitoredURL) {

        long start = System.currentTimeMillis();

        return webClient
                .get()
                .uri(monitoredURL.getMonitoredURL())
                .exchangeToMono(response->
                {
                    long responseTime = System.currentTimeMillis()-start;
                    HealthCheck healthCheck = HealthCheck.builder()
                            .monitoredUrl(monitoredURL)
                            .statusCode(response.statusCode().value())
                            .responseTimeMs(responseTime)
                            .lastCheck(LocalDateTime.now())
                            .isUp(response.statusCode().is2xxSuccessful())
                            .build();
                    return Mono.fromCallable(()->
                            healthCheckRepository.save(healthCheck));

                })
                .timeout(Duration.ofSeconds(5))
                .onErrorResume(ex ->{
                    long responseTime = System.currentTimeMillis() - start;
                    HealthCheck healthCheck = HealthCheck.builder()
                            .monitoredUrl(monitoredURL)
                            .statusCode(0)
                            .responseTimeMs(responseTime)
                            .isUp(false)
                            .lastCheck(LocalDateTime.now())
                            .errorMessage(ex.getMessage())
                            .build();
                    return Mono.fromCallable(()->
                            healthCheckRepository.save(healthCheck));
                });

    }

    public UrlResponse addUrl(UrlRequest urlRequest) {
        MonitoredUrl url = MonitoredUrl
                .builder()
                .monitoredURL(urlRequest.getUrl())
                .name(urlRequest.getName())
                .build();
        MonitoredUrl saved =  monitoredUrlRepository.save(url);
        return UrlResponse.builder()
                .name(saved.getName())
                .createdAt(saved.getCreatedAt())
                .build();
    }

    public List<HealthCheckResponse> checkAllUrls() {
        List<MonitoredUrl> urls = monitoredUrlRepository.findAll();
        return urls.stream()
                .map(url -> {
                    List<HealthCheck> checks = healthCheckRepository
                            .findByMonitoredUrl_IdOrderByLastCheckDesc(url.getId());
                    if(checks.isEmpty())
                        return null;
                    return toResponse(checks.get(0));
                })
                .filter(Objects::nonNull)
                .toList();

    }


    public List<HealthCheckResponse> getHistoryById(Long id) {
        List<HealthCheck> healthChecks = healthCheckRepository.findByMonitoredUrl_IdOrderByLastCheckDesc(id);
        return healthChecks.stream()
                .map(this::toResponse)
                .toList();
    }

    private HealthCheckResponse toResponse(HealthCheck healthCheck) {
        return HealthCheckResponse.builder()
                .urlId(healthCheck.getMonitoredUrl().getId())
                .url(healthCheck.getMonitoredUrl().getMonitoredURL())
                .createdAt(healthCheck.getMonitoredUrl().getCreatedAt())
                .lastCheck(healthCheck.getLastCheck())
                .responseTime(healthCheck.getResponseTimeMs())
                .statusCode(healthCheck.getStatusCode())
                .errorMessage(healthCheck.getErrorMessage())
                .up(healthCheck.getIsUp())
                .build();
    }


    public void deleteUrl(Long id) {
        monitoredUrlRepository.deleteById(id);
    }


}
