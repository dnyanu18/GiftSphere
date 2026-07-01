package com.giftsphere.giftsphere_backend.service;

import com.giftsphere.giftsphere_backend.model.GiftAssignment;
import com.giftsphere.giftsphere_backend.repository.GiftAssignmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class GiftAssignmentServiceImpl implements GiftAssignmentService {

    private final GiftAssignmentRepository giftAssignmentRepository;

    public GiftAssignmentServiceImpl(GiftAssignmentRepository giftAssignmentRepository) {
        this.giftAssignmentRepository = giftAssignmentRepository;
    }

    @Override
    public GiftAssignment assignGift(GiftAssignment assignment) {
        assignment.setStatus("ASSIGNED");
        return giftAssignmentRepository.save(assignment);
    }

    @Override
    public List<GiftAssignment> getAssignmentsByEmployee(Long userId) {
        return giftAssignmentRepository.findByEmployeeId(userId);
    }
}
