package com.giftsphere.giftsphere_backend.controller;

import com.giftsphere.giftsphere_backend.model.GiftAssignment;
import com.giftsphere.giftsphere_backend.model.GiftPoll;
import com.giftsphere.giftsphere_backend.service.GiftAssignmentService;
import com.giftsphere.giftsphere_backend.service.GiftPollService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employee")
@CrossOrigin(origins = "http://localhost:3000")
public class EmployeeController {

    private final GiftPollService giftPollService;
    private final GiftAssignmentService giftAssignmentService;

    public EmployeeController(GiftPollService giftPollService,
                              GiftAssignmentService giftAssignmentService) {
        this.giftPollService = giftPollService;
        this.giftAssignmentService = giftAssignmentService;
    }

    @GetMapping("/poll")
    public GiftPoll getActivePoll() {
        return giftPollService.getActivePoll();
    }

    // ✅ Updated to accept userId as a parameter
    @PostMapping("/vote")
    public GiftPoll vote(
            @RequestParam Long pollId,
            @RequestParam String option,
            @RequestParam Long userId
    ) {
        return giftPollService.vote(pollId, option, userId);
    }

    @GetMapping("/orders/{userId}")
    public List<GiftAssignment> myOrders(@PathVariable Long userId) {
        return giftAssignmentService.getAssignmentsByEmployee(userId);
    }
}