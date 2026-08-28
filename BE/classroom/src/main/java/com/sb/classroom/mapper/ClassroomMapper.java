package com.sb.classroom.mapper;

import com.sb.classroom.dto.classroom.ClassroomResponse;
import com.sb.classroom.dto.classroom.CreateClassroomRequest;
import com.sb.classroom.dto.classroom.UpdateClassroomRequest;
import com.sb.classroom.model.Classroom;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface ClassroomMapper {

    @Mapping(target = "currentEnrollments", source = "currentEnrollments")
    ClassroomResponse toResponse(Classroom classroom, long currentEnrollments);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "enrollments", ignore = true)
    @Mapping(target = "timetables", ignore = true)
    Classroom toEntity(CreateClassroomRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "enrollments", ignore = true)
    @Mapping(target = "timetables", ignore = true)
    void updateEntityFromRequest(UpdateClassroomRequest request, @MappingTarget Classroom classroom);
}
