package com.sb.classroom.dto.timetable;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record UpdateTimetableRequest(
        @NotNull(message = "classroomId không được để trống")
        Long classroomId,

        @NotNull(message = "subjectId không được để trống")
        Long subjectId,

        @NotNull(message = "teacherId không được để trống")
        Long teacherId,

        @NotBlank(message = "dayOfWeek không được để trống")
        String dayOfWeek,

        @NotBlank(message = "slot không được để trống")
        String slot,

        @Size(max = 50, message = "Phòng học tối đa 50 ký tự")
        String room
) {
}
