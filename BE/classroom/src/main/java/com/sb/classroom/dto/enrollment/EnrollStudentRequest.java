package com.sb.classroom.dto.enrollment;

import jakarta.validation.constraints.NotNull;

public record EnrollStudentRequest(
        @NotNull(message = "studentId không được để trống")
        Long studentId,

        @NotNull(message = "classroomId không được để trống")
        Long classroomId
) {
}
