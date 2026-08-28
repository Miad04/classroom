package com.sb.classroom.controller;

import com.sb.classroom.dto.account.AccountResponse;
import com.sb.classroom.dto.account.UpdateRoleRequest;
import com.sb.classroom.dto.account.UpdateStatusRequest;
import com.sb.classroom.service.AccountService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AccountController {

    private final AccountService accountService;

    @GetMapping("/accounts/me")
    public ResponseEntity<AccountResponse> getCurrentAccount(Authentication authentication) {
        return ResponseEntity.ok(accountService.getCurrentAccount(authentication.getName()));
    }

    @GetMapping("/admin/accounts")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<AccountResponse>> getAllAccounts() {
        return ResponseEntity.ok(accountService.getAllAccounts());
    }

    @GetMapping("/admin/accounts/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AccountResponse> getAccountById(@PathVariable Long id) {
        return ResponseEntity.ok(accountService.getAccountById(id));
    }

    @PutMapping("/admin/accounts/{id}/roles")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AccountResponse> updateRoles(
            @PathVariable Long id,
            @Valid @RequestBody UpdateRoleRequest request
    ) {
        return ResponseEntity.ok(accountService.updateRoles(id, request));
    }

    @PutMapping("/admin/accounts/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<AccountResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateStatusRequest request
    ) {
        return ResponseEntity.ok(accountService.updateStatus(id, request));
    }
}
