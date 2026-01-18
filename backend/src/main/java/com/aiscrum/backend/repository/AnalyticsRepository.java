package com.aiscrum.backend.repository;

import com.aiscrum.backend.model.Analytics;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.Optional;

public interface AnalyticsRepository extends MongoRepository<Analytics, String> {
    Optional<Analytics> findByUserId(String userId);
}
