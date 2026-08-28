package com.sb.classroom.dto.attendance;

import java.time.LocalDate;

public record AttendanceResponse(
        Long id,
        Long timetableId,
        Long studentId,
        String studentUsername,
        String studentFullName,
        LocalDate date,
        String status,
        String note,
        Long markedById,
        String markedByUsername
) {
}
