package com.giftsphere.giftsphere_backend.controller;

import com.giftsphere.giftsphere_backend.model.User;
import com.giftsphere.giftsphere_backend.repository.UserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/create-hr")
    @PreAuthorize("hasRole('ORGANIZATION')")
    public User createHR(@RequestBody User user) {
        user.setRole("HR");
        return userRepository.save(user);
    }

    @PostMapping("/create-employee")
    @PreAuthorize("hasRole('HR')")
    public User createEmployee(@RequestBody User user) {
        user.setRole("EMPLOYEE");
        return userRepository.save(user);
    }
}
