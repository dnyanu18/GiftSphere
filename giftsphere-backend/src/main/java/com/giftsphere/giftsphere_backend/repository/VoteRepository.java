package com.giftsphere.giftsphere_backend.repository;

import com.giftsphere.giftsphere_backend.model.Vote;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VoteRepository extends JpaRepository<Vote, Long> {
    // ✅ Check if this user has already voted in this specific poll
    boolean existsByUserIdAndPollId(Long userId, Long pollId);
}