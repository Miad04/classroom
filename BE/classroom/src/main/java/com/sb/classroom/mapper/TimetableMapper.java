package com.sb.classroom.mapper;

import com.sb.classroom.dto.timetable.TimetableResponse;
import com.sb.classroom.model.Timetable;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface TimetableMapper {

    @Mapping(target = "classroomId", source = "classroom.id")
    @Mapping(target = "classroomCode", source = "classroom.code")
    @Mapping(target = "subjectId", source = "subject.id")
    @Mapping(target = "subjectCode", source = "subject.code")
    @Mapping(target = "teacherId", source = "teacher.id")
    @Mapping(target = "teacherFullName", expression = "java(timetable.getTeacher().getFullName() != null ? timetable.getTeacher().getFullName() : timetable.getTeacher().getUsername())")
    TimetableResponse toResponse(Timetable timetable);

    List<TimetableResponse> toResponseList(List<Timetable> timetables);
}
