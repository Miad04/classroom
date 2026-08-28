package com.sb.classroom.dto.attendance;

public record AttendanceReportResponse(
        Long studentId,
        String studentUsername,
        String studentFullName,
        long totalSessions,
        long presentCount,
        long absentCount,
        long excusedCount,
        long lateCount,
        double attendanceRate
) {
}
