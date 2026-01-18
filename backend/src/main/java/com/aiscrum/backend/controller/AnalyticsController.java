package com.aiscrum.backend.controller;

import com.aiscrum.backend.model.Analytics;
import com.aiscrum.backend.repository.AnalyticsRepository;
import com.aiscrum.backend.service.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {
    @Autowired
    AnalyticsRepository analyticsRepository;

    @GetMapping
    public ResponseEntity<?> getUserAnalytics() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        Analytics analytics = analyticsRepository.findByUserId(userDetails.getId())
                .orElseGet(() -> {
                    Analytics newAnalytics = new Analytics();
                    newAnalytics.setUserId(userDetails.getId());
                    newAnalytics.setSessionsProcessed(0);
                    newAnalytics.setTranscriptsGenerated(0);
                    newAnalytics.setMomsGenerated(0);
                    newAnalytics.setTasksCreated(0);
                    newAnalytics.setEventsCreated(0);
                    return analyticsRepository.save(newAnalytics);
                });
        return ResponseEntity.ok(analytics);
    }

    @PostMapping("/update")
    public ResponseEntity<?> updateAnalytics(@RequestBody Analytics updatePayload) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication()
                .getPrincipal();
        Analytics analytics = analyticsRepository.findByUserId(userDetails.getId())
                .orElseGet(() -> {
                    Analytics newAnalytics = new Analytics();
                    newAnalytics.setUserId(userDetails.getId());
                    return newAnalytics;
                });

        analytics.setSessionsProcessed(analytics.getSessionsProcessed() + updatePayload.getSessionsProcessed());
        analytics
                .setTranscriptsGenerated(analytics.getTranscriptsGenerated() + updatePayload.getTranscriptsGenerated());
        analytics.setMomsGenerated(analytics.getMomsGenerated() + updatePayload.getMomsGenerated());
        analytics.setTasksCreated(analytics.getTasksCreated() + updatePayload.getTasksCreated());
        analytics.setEventsCreated(analytics.getEventsCreated() + updatePayload.getEventsCreated());
        analytics.setLastUpdated(LocalDateTime.now());

        analyticsRepository.save(analytics);
        return ResponseEntity.ok(analytics);
    }
}
