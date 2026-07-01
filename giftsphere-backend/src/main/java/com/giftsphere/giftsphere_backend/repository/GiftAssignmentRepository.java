package com.giftsphere.giftsphere_backend.repository;

import com.giftsphere.giftsphere_backend.model.GiftAssignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GiftAssignmentRepository extends JpaRepository<GiftAssignment, Long> {

    List<GiftAssignment> findByEmployeeId(Long employeeId);
}
