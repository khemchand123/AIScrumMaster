package com.aiscrum.backend.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Data
@Document(collection = "analytics")
public class Analytics {
    @Id
    private String id;
    private String userId;
    private int sessionsProcessed;
    private int transcriptsGenerated;
    private int momsGenerated;
    private int tasksCreated;
    private int eventsCreated;
    private LocalDateTime lastUpdated;
}
