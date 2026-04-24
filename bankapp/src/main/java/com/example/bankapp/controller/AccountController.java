
        package com.example.bankapp.controller;

import com.example.bankapp.entity.Account;
import com.example.bankapp.service.AccountService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/account")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    // ✅ Get Balance (NO ID)
    @GetMapping("/balance")
    public Account getBalance() {
        return accountService.getBalance();
    }

    // ✅ Deposit (NO ID)
    @PostMapping("/deposit")
    public String deposit(@RequestParam Double amount) {
        return accountService.deposit(amount);
    }

    // ✅ Withdraw (NO ID)
    @PostMapping("/withdraw")
    public String withdraw(@RequestParam Double amount) {
        return accountService.withdraw(amount);
    }

    // ✅ Transfer
    @PostMapping("/transfer")
    public String transfer(@RequestParam Long toAccountId,
                           @RequestParam Double amount) {
        return accountService.transfer(toAccountId, amount);
    }
}

