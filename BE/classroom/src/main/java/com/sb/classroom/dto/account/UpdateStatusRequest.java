package com.sb.classroom.dto.account;

import jakarta.validation.constraints.NotBlank;

public record UpdateStatusRequest(
        @NotBlank(message = "Status không được để trống")
        String status
) {}
