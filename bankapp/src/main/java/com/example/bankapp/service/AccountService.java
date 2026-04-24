
        package com.example.bankapp.service;

import com.example.bankapp.entity.Account;
import com.example.bankapp.entity.User;
import com.example.bankapp.repository.AccountRepository;
import com.example.bankapp.repository.UserRepository;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;

    public AccountService(AccountRepository accountRepository,
                          UserRepository userRepository) {
        this.accountRepository = accountRepository;
        this.userRepository = userRepository;
    }

    // ✅ Get logged-in user email from JWT
    private String getLoggedInUserEmail() {
        return (String) SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getPrincipal();
    }

    // ✅ Get account of logged-in user
    public Account getUserAccount() {

        String email = getLoggedInUserEmail();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return accountRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Account not found"));
    }

    // ✅ GET BALANCE
    public Account getBalance() {
        return getUserAccount();
    }

    // ✅ DEPOSIT
    public String deposit(Double amount) {

        Account account = getUserAccount();

        account.setBalance(account.getBalance() + amount);

        accountRepository.save(account);

        return "Deposit successful";
    }

    // ✅ WITHDRAW
    public String withdraw(Double amount) {

        Account account = getUserAccount();

        if (account.getBalance() < amount) {
            return "Insufficient balance";
        }

        account.setBalance(account.getBalance() - amount);

        accountRepository.save(account);

        return "Withdraw successful";
    }

    // ✅ TRANSFER
    public String transfer(Long toAccountId, Double amount) {

        Account fromAccount = getUserAccount();

        Account toAccount = accountRepository.findById(toAccountId)
                .orElseThrow(() -> new RuntimeException("Receiver account not found"));

        if (fromAccount.getBalance() < amount) {
            return "Insufficient balance";
        }

        fromAccount.setBalance(fromAccount.getBalance() - amount);
        toAccount.setBalance(toAccount.getBalance() + amount);

        accountRepository.save(fromAccount);
        accountRepository.save(toAccount);

        return "Transfer successful";
    }
}
