package com.giftsphere.giftsphere_backend.service;

import com.giftsphere.giftsphere_backend.model.GiftPoll;
import java.util.List;
import java.util.Map;

public interface GiftPollService {
    GiftPoll createPoll(GiftPoll poll);
    List<GiftPoll> getAllPolls();
    GiftPoll getActivePoll();
    
    // ✅ Updated to include userId
    GiftPoll vote(Long pollId, String selectedOption, Long userId);

    Map<String, Object> getLatestPollResult();
}