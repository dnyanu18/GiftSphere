package com.giftsphere.giftsphere_backend.service;

import com.giftsphere.giftsphere_backend.model.User;
import java.util.List;

public interface UserService {
    User saveUser(User user);
    User getUserById(Long id);
    List<User> getAllUsers();
}
