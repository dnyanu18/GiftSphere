package com.giftsphere.giftsphere_backend.controller;

import com.giftsphere.giftsphere_backend.model.User;
import com.giftsphere.giftsphere_backend.repository.UserRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/org")
@PreAuthorize("hasRole('ORGANIZATION')")
public class OrgController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public OrgController(UserRepository userRepository,
                         PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // ✅ Add HR
    @PostMapping("/add-hr")
    public User addHr(@RequestBody User user) {
        user.setRole("HR");
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    // ✅ List HRs
    @GetMapping("/hrs")
    public List<User> getAllHrs() {
        return userRepository.findByRole("HR");
    }
 // 🔥 DELETE HR
    @DeleteMapping("/hrs/{id}")
    public void deleteHr(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("HR not found"));

        if (!user.getRole().equals("HR")) {
            throw new RuntimeException("You can only delete HR");
        }

        userRepository.deleteById(id);
    }

}
