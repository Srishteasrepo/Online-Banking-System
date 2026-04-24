
        package com.example.bankapp.service;

import com.example.bankapp.dto.LoginDTO;
import com.example.bankapp.dto.UserDTO;
import com.example.bankapp.entity.User;
import com.example.bankapp.entity.Account;
import com.example.bankapp.repository.UserRepository;
import com.example.bankapp.repository.AccountRepository;
import com.example.bankapp.security.JwtUtil;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.UUID;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final AccountRepository accountRepository;

    public UserService(UserRepository userRepository,
                       AccountRepository accountRepository) {
        this.userRepository = userRepository;
        this.accountRepository = accountRepository;
    }

    // ✅ REGISTER (NOW CREATES ACCOUNT ALSO)
    public String register(UserDTO userDTO) {

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // Create user
        User user = new User();
        user.setName(userDTO.getName());
        user.setEmail(userDTO.getEmail());
        user.setPassword(encoder.encode(userDTO.getPassword()));

        userRepository.save(user);

        // 🔥 CREATE ACCOUNT AUTOMATICALLY
        Account account = new Account();
        account.setAccountNumber("ACC-" + UUID.randomUUID().toString().substring(0, 6));
        account.setBalance(0.0);

        // 🔥 CRITICAL LINE (LINK USER)
        account.setUser(user);

        accountRepository.save(account);

        return "User registered successfully with account";
    }

    // ✅ LOGIN
    public String login(LoginDTO loginDTO) {

        Optional<User> userOptional = userRepository.findByEmail(loginDTO.getEmail());

        if (userOptional.isEmpty()) {
            return "User not found";
        }

        User user = userOptional.get();

        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        if (encoder.matches(loginDTO.getPassword(), user.getPassword())) {
            return JwtUtil.generateToken(user.getEmail());
        } else {
            return "Invalid password";
        }
    }
}

