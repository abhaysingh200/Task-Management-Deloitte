package com.teamflow.service;

import com.teamflow.dto.TaskRequest;
import com.teamflow.model.Task;
import com.teamflow.model.TaskStatus;
import com.teamflow.model.User;
import com.teamflow.repository.TaskRepository;
import com.teamflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Autowired
    private UserRepository userRepository;

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public List<Task> getTasksByStatus(String status) {
        return taskRepository.findByStatus(TaskStatus.valueOf(status.toUpperCase()));
    }
    
    public List<Task> getTasksByAssignedUser(Long userId) {
        return taskRepository.findByAssignedToId(userId);
    }
    
    public List<Task> getTasksByStatusAndAssignedUser(String status, Long userId) {
        return taskRepository.findByStatusAndAssignedToId(TaskStatus.valueOf(status.toUpperCase()), userId);
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id).orElseThrow(() -> new RuntimeException("Task not found"));
    }

    public Task createTask(TaskRequest request, String creatorEmail) {
        User creator = userRepository.findByEmail(creatorEmail)
                .orElseThrow(() -> new RuntimeException("Creator not found"));

        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setCreatedBy(creator);
        
        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        } else {
            task.setStatus(TaskStatus.TODO);
        }

        if (request.getAssignedToId() != null) {
            User assignee = userRepository.findById(request.getAssignedToId())
                    .orElseThrow(() -> new RuntimeException("Assignee not found"));
            task.setAssignedTo(assignee);
        }

        return taskRepository.save(task);
    }

    public Task updateTask(Long id, TaskRequest request, String userEmail, boolean isAdmin) {
        Task task = getTaskById(id);
        
        // Simple authorization check: only Admin, Creator, or Assignee can update
        User currentUser = userRepository.findByEmail(userEmail).get();
        boolean isCreator = task.getCreatedBy().getId().equals(currentUser.getId());
        boolean isAssignee = task.getAssignedTo() != null && task.getAssignedTo().getId().equals(currentUser.getId());

        if (!isAdmin && !isCreator && !isAssignee) {
            throw new RuntimeException("Unauthorized to update this task");
        }

        if (request.getTitle() != null) task.setTitle(request.getTitle());
        if (request.getDescription() != null) task.setDescription(request.getDescription());
        if (request.getStatus() != null) task.setStatus(request.getStatus());

        if (request.getAssignedToId() != null) {
            User assignee = userRepository.findById(request.getAssignedToId())
                    .orElseThrow(() -> new RuntimeException("Assignee not found"));
            task.setAssignedTo(assignee);
        }

        return taskRepository.save(task);
    }

    public void deleteTask(Long id, boolean isAdmin) {
        Task task = getTaskById(id);
        // Only Admin can delete tasks in this simple logic (can be adjusted)
        if (!isAdmin) {
             throw new RuntimeException("Only Admin can delete tasks");
        }
        taskRepository.delete(task);
    }
}
