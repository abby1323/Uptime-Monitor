package com.tetriz_ai.uptime_monitor.scheduler;

import com.tetriz_ai.uptime_monitor.entity.MonitoredUrl;
import com.tetriz_ai.uptime_monitor.repository.MonitoredUrlRepository;
import com.tetriz_ai.uptime_monitor.service.MonitoredUrlService;
import lombok.RequiredArgsConstructor;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import reactor.core.publisher.Flux;

import java.util.List;

@Component
@RequiredArgsConstructor
public class UrlScheduler {

    private final MonitoredUrlRepository monitoredUrlRepository;
    private final MonitoredUrlService monitoredUrlService;

    @Scheduled(fixedRate = 10000)
    public void checkUrls(){
        List<MonitoredUrl> urls = monitoredUrlRepository.findAll();

        if(urls.isEmpty()){
            return;
        }

        Flux.fromIterable(urls)
                .flatMap(monitoredUrlService::checkUrl)
                .then()
                .subscribe();
    }
}
