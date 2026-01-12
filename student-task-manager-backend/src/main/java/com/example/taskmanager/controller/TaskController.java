package com.example.taskmanager.controller;

import com.example.taskmanager.entity.*;
import com.example.taskmanager.repository.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/tasks")
public class TaskController {

    private final TaskRepository taskRepo;
    private final UserRepository userRepo;

    public TaskController(TaskRepository t, UserRepository u) {
        taskRepo = t; userRepo = u;
    }

    @PostMapping("/{username}")
    public Task create(@PathVariable String username, @RequestBody Task task) {
        User user = userRepo.findByUsername(username);
        task.setUser(user);
        task.setStatus("PENDING");
        return taskRepo.save(task);
    }

    @GetMapping("/{username}")
    public List<Task> list(@PathVariable String username) {
        User user = userRepo.findByUsername(username);
        return taskRepo.findByUser(user);
    }

    @PutMapping("/{id}")
    public Task completeTask(@PathVariable Long id) {
        Task task = taskRepo.findById(id).get();
        task.setStatus("COMPLETED");
        return taskRepo.save(task);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        taskRepo.deleteById(id);
    }
}
