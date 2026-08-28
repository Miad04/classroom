package com.sb.classroom.dto.attendance;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record MarkAttendanceItemRequest(
        @NotNull(message = "studentId không được để trống")
        Long studentId,

        @NotBlank(message = "status không được để trống")
        String status, // PRESENT, ABSENT, EXCUSED, LATE

        @Size(max = 255, message = "Ghi chú tối đa 255 ký tự")
        String note
) {
}
