package com.sb.classroom.mapper;

import com.sb.classroom.dto.subject.CreateSubjectRequest;
import com.sb.classroom.dto.subject.SubjectResponse;
import com.sb.classroom.dto.subject.UpdateSubjectRequest;
import com.sb.classroom.model.Subject;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.util.List;

@Mapper(componentModel = "spring")
public interface SubjectMapper {

    SubjectResponse toResponse(Subject subject);

    List<SubjectResponse> toResponseList(List<Subject> subjects);

    @Mapping(target = "id", ignore = true)
    Subject toEntity(CreateSubjectRequest request);

    @Mapping(target = "id", ignore = true)
    void updateEntityFromRequest(UpdateSubjectRequest request, @MappingTarget Subject subject);
}
