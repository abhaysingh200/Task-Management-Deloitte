package com.teamflow.dto;

import jakarta.validation.constraints.NotBlank;
import com.teamflow.model.TaskStatus;

public class TaskRequest {
    @NotBlank(message = "Title is required")
    private String title;
    
    private String description;
    private Long assignedToId;
    private TaskStatus status;

    // Getters and Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Long getAssignedToId() { return assignedToId; }
    public void setAssignedToId(Long assignedToId) { this.assignedToId = assignedToId; }
    public TaskStatus getStatus() { return status; }
    public void setStatus(TaskStatus status) { this.status = status; }
}
