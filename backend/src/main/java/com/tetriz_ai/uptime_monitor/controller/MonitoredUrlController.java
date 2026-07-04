package com.tetriz_ai.uptime_monitor.controller;

import com.tetriz_ai.uptime_monitor.dto.HealthCheckResponse;
import com.tetriz_ai.uptime_monitor.dto.UrlRequest;
import com.tetriz_ai.uptime_monitor.dto.UrlResponse;
import com.tetriz_ai.uptime_monitor.service.MonitoredUrlService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/urls")
public class MonitoredUrlController {

    private final MonitoredUrlService monitoredUrlService;

    @PostMapping
    public ResponseEntity<?> addUrl(@RequestBody UrlRequest urlRequest){
        UrlResponse response =  monitoredUrlService.addUrl(urlRequest);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<?> checkUrls(){
        List<HealthCheckResponse> responseList = monitoredUrlService.checkAllUrls();
        return ResponseEntity.ok(responseList);
    }

    @GetMapping("/{id}/history")
    public ResponseEntity<?> getHistory(@PathVariable Long id){
        List<HealthCheckResponse> responseList = monitoredUrlService.getHistoryById(id);
        return ResponseEntity.ok(responseList);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUrl(@PathVariable Long id){
        monitoredUrlService.deleteUrl(id);
        return ResponseEntity.ok("Deleted");
    }


}
