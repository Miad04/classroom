package com.sb.classroom.mapper;

import com.sb.classroom.dto.enrollment.EnrollmentResponse;
import com.sb.classroom.model.Enrollment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring")
public interface EnrollmentMapper {

    @Mapping(target = "studentId", source = "student.id")
    @Mapping(target = "studentUsername", source = "student.username")
    @Mapping(target = "studentFullName", source = "student.fullName")
    @Mapping(target = "studentEmail", source = "student.email")
    @Mapping(target = "classroomId", source = "classroom.id")
    @Mapping(target = "classroomCode", source = "classroom.code")
    EnrollmentResponse toResponse(Enrollment enrollment);

    List<EnrollmentResponse> toResponseList(List<Enrollment> enrollments);
}
