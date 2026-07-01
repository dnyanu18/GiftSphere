package com.giftsphere.giftsphere_backend.model;

import jakarta.persistence.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Entity
@Table(name = "gift_polls")
public class GiftPoll {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @ElementCollection
    @CollectionTable(
        name = "gift_options",
        joinColumns = @JoinColumn(name = "poll_id")
    )
    @Column(name = "option_name")
    private List<String> options;

    @ElementCollection
    @CollectionTable(
        name = "poll_votes",
        joinColumns = @JoinColumn(name = "poll_id")
    )
    @MapKeyColumn(name = "option_name")
    @Column(name = "vote_count")
    private Map<String, Integer> votes = new HashMap<>();

    private boolean active;

    public GiftPoll() {}

    // -------- GETTERS --------
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public List<String> getOptions() { return options; }
    public Map<String, Integer> getVotes() { return votes; }
    public boolean isActive() { return active; }

    // -------- SETTERS --------
    public void setId(Long id) { this.id = id; }

    public void setTitle(String title) { this.title = title; }

    public void setOptions(List<String> options) {
        this.options = options;

        // 🔥 AUTO-INITIALIZE VOTES
        options.forEach(opt -> votes.putIfAbsent(opt, 0));
    }

    public void setVotes(Map<String, Integer> votes) {
        this.votes = votes;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}
