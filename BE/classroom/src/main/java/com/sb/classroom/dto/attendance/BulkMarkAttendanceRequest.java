package com.sb.classroom.dto.attendance;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.util.List;

public record BulkMarkAttendanceRequest(
        @NotNull(message = "timetableId không được để trống")
        Long timetableId,

        @NotNull(message = "date không được để trống")
        LocalDate date,

        @NotEmpty(message = "Danh sách điểm danh không được để trống")
        List<@Valid MarkAttendanceItemRequest> items
) {
}
