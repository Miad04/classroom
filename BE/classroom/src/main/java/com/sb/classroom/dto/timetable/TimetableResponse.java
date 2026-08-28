package com.sb.classroom.dto.timetable;

public record TimetableResponse(
        Long id,
        Long classroomId,
        String classroomCode,
        Long subjectId,
        String subjectCode,
        Long teacherId,
        String teacherFullName,
        String dayOfWeek,
        String slot,
        String room
) {
}
