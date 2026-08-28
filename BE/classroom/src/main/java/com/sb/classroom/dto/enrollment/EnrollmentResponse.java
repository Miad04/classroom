package com.sb.classroom.dto.enrollment;

import java.time.LocalDateTime;

public record EnrollmentResponse(
        Long id,
        Long studentId,
        String studentUsername,
        String studentFullName,
        String studentEmail,
        Long classroomId,
        String classroomCode,
        String status,
        LocalDateTime enrolledAt,
        LocalDateTime cancelledAt
) {
}
