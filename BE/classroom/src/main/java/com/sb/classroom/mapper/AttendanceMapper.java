package com.sb.classroom.mapper;

import com.sb.classroom.dto.attendance.AttendanceResponse;
import com.sb.classroom.model.Attendance;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface AttendanceMapper {

    @Mapping(target = "timetableId", source = "timetable.id")
    @Mapping(target = "studentId", source = "student.id")
    @Mapping(target = "studentUsername", source = "student.username")
    @Mapping(target = "studentFullName", expression = "java(attendance.getStudent().getFullName() != null ? attendance.getStudent().getFullName() : attendance.getStudent().getUsername())")
    @Mapping(target = "markedById", source = "markedBy.id")
    @Mapping(target = "markedByUsername", source = "markedBy.username")
    AttendanceResponse toResponse(Attendance attendance);

    List<AttendanceResponse> toResponseList(List<Attendance> attendances);
}
