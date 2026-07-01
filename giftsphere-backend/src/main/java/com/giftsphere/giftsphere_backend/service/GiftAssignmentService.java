package com.giftsphere.giftsphere_backend.service;

import com.giftsphere.giftsphere_backend.model.GiftAssignment;
import java.util.List;

public interface GiftAssignmentService {

    GiftAssignment assignGift(GiftAssignment assignment);

    List<GiftAssignment> getAssignmentsByEmployee(Long userId);
}
