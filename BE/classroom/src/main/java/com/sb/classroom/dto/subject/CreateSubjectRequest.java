package com.sb.classroom.dto.subject;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateSubjectRequest(
        @NotBlank(message = "Mã môn học không được để trống")
        @Size(max = 50, message = "Mã môn học tối đa 50 ký tự")
        String code,

        @Size(max = 255, message = "Mô tả tối đa 255 ký tự")
        String description
) {
}
