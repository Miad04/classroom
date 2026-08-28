package com.sb.classroom.service;

import com.sb.classroom.dto.subject.CreateSubjectRequest;
import com.sb.classroom.dto.subject.SubjectResponse;
import com.sb.classroom.dto.subject.UpdateSubjectRequest;
import com.sb.classroom.exception.DuplicateResourceException;
import com.sb.classroom.exception.ResourceNotFoundException;
import com.sb.classroom.mapper.SubjectMapper;
import com.sb.classroom.model.Subject;
import com.sb.classroom.repository.SubjectRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SubjectService {

    private final SubjectRepository subjectRepository;
    private final SubjectMapper subjectMapper;

    @Transactional(readOnly = true)
    public List<SubjectResponse> getAllSubjects() {
        return subjectMapper.toResponseList(subjectRepository.findAll());
    }

    @Transactional(readOnly = true)
    public SubjectResponse getSubjectById(Long id) {
        Subject subject = subjectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Môn học không tồn tại với ID: " + id));
        return subjectMapper.toResponse(subject);
    }

    @Transactional
    public SubjectResponse createSubject(CreateSubjectRequest request) {
        if (subjectRepository.existsByCode(request.code())) {
            throw new DuplicateResourceException("Mã môn học đã tồn tại: " + request.code());
        }

        Subject subject = subjectMapper.toEntity(request);
        subject.setCode(request.code().trim().toUpperCase());

        Subject savedSubject = subjectRepository.save(subject);
        return subjectMapper.toResponse(savedSubject);
    }

    @Transactional
    public SubjectResponse updateSubject(Long id, UpdateSubjectRequest request) {
        Subject subject = subjectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Môn học không tồn tại với ID: " + id));

        String newCode = request.code().trim().toUpperCase();
        if (!subject.getCode().equalsIgnoreCase(newCode) && subjectRepository.existsByCode(newCode)) {
            throw new DuplicateResourceException("Mã môn học đã tồn tại: " + newCode);
        }

        subjectMapper.updateEntityFromRequest(request, subject);
        subject.setCode(newCode);

        Subject savedSubject = subjectRepository.save(subject);
        return subjectMapper.toResponse(savedSubject);
    }

    @Transactional
    public void deleteSubject(Long id) {
        if (!subjectRepository.existsById(id)) {
            throw new ResourceNotFoundException("Môn học không tồn tại với ID: " + id);
        }
        subjectRepository.deleteById(id);
    }
}
