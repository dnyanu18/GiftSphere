package com.giftsphere.giftsphere_backend.controller;

import com.giftsphere.giftsphere_backend.model.GiftAssignment;
import com.giftsphere.giftsphere_backend.model.GiftPoll;
import com.giftsphere.giftsphere_backend.model.User;
import com.giftsphere.giftsphere_backend.repository.UserRepository;
import com.giftsphere.giftsphere_backend.service.GiftAssignmentService;
import com.giftsphere.giftsphere_backend.service.GiftPollService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/hr")
@CrossOrigin(origins = "http://localhost:3000")
@PreAuthorize("hasRole('HR')")
public class HrController {

    private final GiftPollService giftPollService;
    private final GiftAssignmentService giftAssignmentService;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public HrController(
            GiftPollService giftPollService,
            GiftAssignmentService giftAssignmentService,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.giftPollService = giftPollService;
        this.giftAssignmentService = giftAssignmentService;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // 1️⃣ Create poll
    @PostMapping("/poll")
    public GiftPoll createPoll(@RequestBody GiftPoll poll) {
        return giftPollService.createPoll(poll);
    }

    // 2️⃣ View all polls (optional UI)
    @GetMapping("/polls")
    public List<GiftPoll> getAllPolls() {
        return giftPollService.getAllPolls();
    }

    // 🔥 3️⃣ Latest poll results (USED BY UI)
    @GetMapping("/poll-results/latest")
    public Map<String, Object> getLatestPollResult() {
        return giftPollService.getLatestPollResult();
    }

    // 4️⃣ Real employees
    @GetMapping("/employees")
    public List<User> getEmployees() {
        return userRepository.findByRole("EMPLOYEE");
    }

    // 5️⃣ Assign gift
    @PostMapping("/assign")
    public GiftAssignment assignGift(@RequestBody GiftAssignment assignment) {
        return giftAssignmentService.assignGift(assignment);
    }
 // ✅ Add Employee
    @PostMapping("/add-employee")
    public User addEmployee(@RequestBody User user) {
        user.setRole("EMPLOYEE");
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }
 // 🔥 DELETE EMPLOYEE
    @DeleteMapping("/employees/{id}")
    public void deleteEmployee(@PathVariable Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!user.getRole().equals("EMPLOYEE")) {
            throw new RuntimeException("You can only delete employees");
        }

        userRepository.deleteById(id);
    }




}
