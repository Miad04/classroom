package com.sb.classroom.dto.classroom;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

public record CreateClassroomRequest(
        @NotBlank(message = "Mã lớp học không được để trống")
        @Size(max = 50, message = "Mã lớp học tối đa 50 ký tự")
        String code,

        String status, // STUDYING, PAUSED, FINISHED

        LocalDate startDate,

        LocalDate endDate,

        @NotNull(message = "Sĩ số lớp không được để trống")
        @Min(value = 1, message = "Sĩ số tối thiểu là 1")
        Integer capacity
) {
}
