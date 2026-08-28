package com.sb.classroom.dto.classroom;

import java.time.LocalDate;

public record ClassroomResponse(
        Long id,
        String code,
        String status,
        LocalDate startDate,
        LocalDate endDate,
        int capacity,
        long currentEnrollments
) {
}
