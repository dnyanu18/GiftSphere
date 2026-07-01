package com.giftsphere.giftsphere_backend.repository;

import com.giftsphere.giftsphere_backend.model.GiftPoll;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import jakarta.transaction.Transactional;
import java.util.Optional;

public interface GiftPollRepository extends JpaRepository<GiftPoll, Long> {

    // ✅ Active poll for employee voting
    Optional<GiftPoll> findByActiveTrue();

    // ✅ Latest active poll for HR results
    Optional<GiftPoll> findTopByActiveTrueOrderByIdDesc();

    // 🔥 Deactivate all polls before creating a new one
    @Modifying
    @Transactional
    @Query("UPDATE GiftPoll p SET p.active = false WHERE p.active = true")
    void deactivateAllPolls();
    long countByActiveTrue();

}
