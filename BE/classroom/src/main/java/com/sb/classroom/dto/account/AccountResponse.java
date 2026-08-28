package com.sb.classroom.dto.account;

import java.time.LocalDateTime;
import java.util.List;

public record AccountResponse(
        Long id,
        String username,
        String email,
        String fullName,
        String phone,
        String status,
        List<String> roles,
        LocalDateTime createdAt
) {}
