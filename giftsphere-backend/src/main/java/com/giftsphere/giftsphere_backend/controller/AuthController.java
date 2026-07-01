package com.giftsphere.giftsphere_backend.controller;

import com.giftsphere.giftsphere_backend.model.User;
import com.giftsphere.giftsphere_backend.repository.UserRepository;
import com.giftsphere.giftsphere_backend.security.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder; // ✅ ADD THIS

    public AuthController(
            UserRepository userRepository,
            JwtUtil jwtUtil,
            PasswordEncoder passwordEncoder // ✅ INJECT
    ) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody User user) {

        User dbUser = userRepository.findByEmail(user.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid credentials"));

        // 🔥 OLD USER (plain password detected)
        if (!dbUser.getPassword().startsWith("$2a$")
            && !dbUser.getPassword().startsWith("$2b$")) {

            // match plain password
            if (!dbUser.getPassword().equals(user.getPassword())) {
                throw new RuntimeException("Invalid credentials");
            }

            // 🔐 encode and update password
            dbUser.setPassword(passwordEncoder.encode(user.getPassword()));
            userRepository.save(dbUser);
        }
        // 🔐 NEW USER (BCrypt)
        else if (!passwordEncoder.matches(user.getPassword(), dbUser.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        String token = jwtUtil.generateToken(dbUser.getEmail(), dbUser.getRole());

        return Map.of(
                "id", dbUser.getId(),
                "email", dbUser.getEmail(),
                "role", dbUser.getRole(),
                "token", token
        );
    }

}
