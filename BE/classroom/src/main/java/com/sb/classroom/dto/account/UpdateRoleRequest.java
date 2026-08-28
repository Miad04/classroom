package com.sb.classroom.dto.account;

import jakarta.validation.constraints.NotEmpty;
import java.util.Set;

public record UpdateRoleRequest(
        @NotEmpty(message = "Danh sách role không được để trống")
        Set<String> roles
) {}
