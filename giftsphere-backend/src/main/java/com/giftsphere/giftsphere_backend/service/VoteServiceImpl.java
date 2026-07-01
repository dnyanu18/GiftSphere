package com.giftsphere.giftsphere_backend.service;

import com.giftsphere.giftsphere_backend.model.Vote;
import com.giftsphere.giftsphere_backend.repository.VoteRepository;
import org.springframework.stereotype.Service;

@Service
public class VoteServiceImpl implements VoteService {

    private final VoteRepository voteRepository;

    public VoteServiceImpl(VoteRepository voteRepository) {
        this.voteRepository = voteRepository;
    }

    @Override
    public Vote saveVote(Vote vote) {
        return voteRepository.save(vote);
    }
}
