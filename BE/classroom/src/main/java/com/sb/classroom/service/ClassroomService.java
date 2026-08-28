package com.sb.classroom.service;

import com.sb.classroom.dto.classroom.ClassroomResponse;
import com.sb.classroom.dto.classroom.CreateClassroomRequest;
import com.sb.classroom.dto.classroom.UpdateClassroomRequest;
import com.sb.classroom.exception.DuplicateResourceException;
import com.sb.classroom.exception.ResourceNotFoundException;
import com.sb.classroom.mapper.ClassroomMapper;
import com.sb.classroom.model.Classroom;
import com.sb.classroom.model.Enrollment;
import com.sb.classroom.repository.ClassroomRepository;
import com.sb.classroom.repository.EnrollmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ClassroomService {

    private final ClassroomRepository classroomRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final ClassroomMapper classroomMapper;

    @Transactional(readOnly = true)
    public List<ClassroomResponse> getAllClassrooms(String status) {
        List<Classroom> classrooms;
        if (status != null && !status.isBlank()) {
            try {
                Classroom.ClassStatus classStatus = Classroom.ClassStatus.valueOf(status.toUpperCase());
                classrooms = classroomRepository.findByStatus(classStatus);
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Status không hợp lệ: " + status);
            }
        } else {
            classrooms = classroomRepository.findAll();
        }

        return classrooms.stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public ClassroomResponse getClassroomById(Long id) {
        Classroom classroom = classroomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lớp học không tồn tại với ID: " + id));
        return mapToResponse(classroom);
    }

    @Transactional
    public ClassroomResponse createClassroom(CreateClassroomRequest request) {
        if (classroomRepository.existsByCode(request.code())) {
            throw new DuplicateResourceException("Mã lớp học đã tồn tại: " + request.code());
        }

        Classroom.ClassStatus status = Classroom.ClassStatus.STUDYING;
        if (request.status() != null && !request.status().isBlank()) {
            try {
                status = Classroom.ClassStatus.valueOf(request.status().toUpperCase());
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Status không hợp lệ: " + request.status());
            }
        }

        Classroom classroom = classroomMapper.toEntity(request);
        classroom.setCode(request.code().trim().toUpperCase());
        classroom.setStatus(status);

        Classroom savedClassroom = classroomRepository.save(classroom);
        return mapToResponse(savedClassroom);
    }

    @Transactional
    public ClassroomResponse updateClassroom(Long id, UpdateClassroomRequest request) {
        Classroom classroom = classroomRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Lớp học không tồn tại với ID: " + id));

        String newCode = request.code().trim().toUpperCase();
        if (!classroom.getCode().equalsIgnoreCase(newCode) && classroomRepository.existsByCode(newCode)) {
            throw new DuplicateResourceException("Mã lớp học đã tồn tại: " + newCode);
        }

        if (request.status() != null && !request.status().isBlank()) {
            try {
                classroom.setStatus(Classroom.ClassStatus.valueOf(request.status().toUpperCase()));
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Status không hợp lệ: " + request.status());
            }
        }

        classroomMapper.updateEntityFromRequest(request, classroom);
        classroom.setCode(newCode);

        Classroom savedClassroom = classroomRepository.save(classroom);
        return mapToResponse(savedClassroom);
    }

    @Transactional
    public void deleteClassroom(Long id) {
        if (!classroomRepository.existsById(id)) {
            throw new ResourceNotFoundException("Lớp học không tồn tại với ID: " + id);
        }
        classroomRepository.deleteById(id);
    }

    private ClassroomResponse mapToResponse(Classroom classroom) {
        long currentEnrollments = enrollmentRepository.countByClassroomIdAndStatus(
                classroom.getId(),
                Enrollment.EnrollmentStatus.ENROLLED
        );
        return classroomMapper.toResponse(classroom, currentEnrollments);
    }
}
