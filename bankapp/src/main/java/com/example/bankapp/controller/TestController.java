package com.example.bankapp.controller;

import com.example.bankapp.entity.User;
import com.example.bankapp.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/test")
public class TestController {

    private final UserRepository userRepository;

    public TestController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/add")
    public String addUser() {
        User user = new User();
        user.setName("Srishti");
        user.setEmail("test@gmail.com");
        user.setPassword("1234");
        userRepository.save(user);

        return "User saved!";
    }
}