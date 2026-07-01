package com.giftsphere.giftsphere_backend.service;

import com.giftsphere.giftsphere_backend.model.GiftPoll;
import com.giftsphere.giftsphere_backend.model.Vote;
import com.giftsphere.giftsphere_backend.repository.GiftPollRepository;
import com.giftsphere.giftsphere_backend.repository.VoteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class GiftPollServiceImpl implements GiftPollService {

    private final GiftPollRepository giftPollRepository;
    private final VoteRepository voteRepository; // ✅ Added

    public GiftPollServiceImpl(GiftPollRepository giftPollRepository, VoteRepository voteRepository) {
        this.giftPollRepository = giftPollRepository;
        this.voteRepository = voteRepository;
    }

    @Override
    public GiftPoll createPoll(GiftPoll poll) {
        giftPollRepository.deactivateAllPolls();
        poll.setActive(true);
        return giftPollRepository.save(poll);
    }

    @Override
    public List<GiftPoll> getAllPolls() {
        return giftPollRepository.findAll();
    }

    @Override
    public GiftPoll getActivePoll() {
        return giftPollRepository.findByActiveTrue()
                .orElseThrow(() -> new RuntimeException("No active poll found"));
    }

    @Override
    @Transactional // ✅ Ensures both the vote record and count update together
    public GiftPoll vote(Long pollId, String selectedOption, Long userId) {

        // 🔥 1. CHECK FOR DUPLICATE VOTE
        if (voteRepository.existsByUserIdAndPollId(userId, pollId)) {
            throw new RuntimeException("You have already voted in this poll!");
        }

        GiftPoll poll = giftPollRepository.findById(pollId)
                .orElseThrow(() -> new RuntimeException("Poll not found"));

        if (!poll.isActive()) {
            throw new RuntimeException("Poll is closed");
        }

        // 🔥 2. RECORD THE VOTE (To prevent future duplicates)
        Vote voteRecord = new Vote();
        voteRecord.setUserId(userId);
        voteRecord.setPollId(pollId);
        voteRecord.setSelectedOption(selectedOption);
        voteRepository.save(voteRecord);

        // 🔥 3. UPDATE THE POLL TALLY
        poll.getVotes().put(
                selectedOption,
                poll.getVotes().getOrDefault(selectedOption, 0) + 1
        );

        return giftPollRepository.save(poll);
    }

    @Override
    public Map<String, Object> getLatestPollResult() {
        GiftPoll poll = giftPollRepository
                .findTopByActiveTrueOrderByIdDesc()
                .orElseThrow(() -> new RuntimeException("No active poll found"));

        String winner = null;
        int maxVotes = -1;

        for (Map.Entry<String, Integer> entry : poll.getVotes().entrySet()) {
            if (entry.getValue() > maxVotes) {
                maxVotes = entry.getValue();
                winner = entry.getKey();
            }
        }

        Map<String, Object> result = new HashMap<>();
        result.put("id", poll.getId());
        result.put("title", poll.getTitle());
        result.put("votes", poll.getVotes());
        result.put("winner", winner);

        return result;
    }
}