package com.teamflow.repository;

import com.teamflow.model.Task;
import com.teamflow.model.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByStatus(TaskStatus status);
    List<Task> findByAssignedToId(Long userId);
    List<Task> findByStatusAndAssignedToId(TaskStatus status, Long userId);
}
