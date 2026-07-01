package com.giftsphere.giftsphere_backend.repository;

import com.giftsphere.giftsphere_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    // 🔥 HR fetches real employees
    List<User> findByRole(String role);
}
