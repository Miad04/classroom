package com.sb.classroom.service;

import com.sb.classroom.dto.enrollment.EnrollStudentRequest;
import com.sb.classroom.dto.enrollment.EnrollmentResponse;
import com.sb.classroom.exception.DuplicateResourceException;
import com.sb.classroom.exception.ResourceNotFoundException;
import com.sb.classroom.mapper.EnrollmentMapper;
import com.sb.classroom.model.Classroom;
import com.sb.classroom.model.Enrollment;
import com.sb.classroom.model.User;
import com.sb.classroom.repository.ClassroomRepository;
import com.sb.classroom.repository.EnrollmentRepository;
import com.sb.classroom.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final ClassroomRepository classroomRepository;
    private final EnrollmentMapper enrollmentMapper;

    @Transactional(readOnly = true)
    public List<EnrollmentResponse> getEnrollments(Long classroomId, Long studentId, String status) {
        List<Enrollment> enrollments;

        if (classroomId != null && studentId != null) {
            enrollments = enrollmentRepository.findByStudentIdAndClassroomId(studentId, classroomId)
                    .map(List::of)
                    .orElseGet(List::of);
        } else if (classroomId != null) {
            enrollments = enrollmentRepository.findByClassroomId(classroomId);
        } else if (studentId != null) {
            enrollments = enrollmentRepository.findByStudentId(studentId);
        } else {
            enrollments = enrollmentRepository.findAll();
        }

        if (status != null && !status.isBlank()) {
            try {
                Enrollment.EnrollmentStatus enrollmentStatus = Enrollment.EnrollmentStatus.valueOf(status.toUpperCase());
                enrollments = enrollments.stream()
                        .filter(e -> e.getStatus() == enrollmentStatus)
                        .toList();
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Status không hợp lệ: " + status);
            }
        }

        return enrollmentMapper.toResponseList(enrollments);
    }

    @Transactional(readOnly = true)
    public EnrollmentResponse getEnrollmentById(Long id) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ghi danh không tồn tại với ID: " + id));
        return enrollmentMapper.toResponse(enrollment);
    }

    @Transactional
    public EnrollmentResponse enrollStudent(EnrollStudentRequest request) {
        User student = userRepository.findById(request.studentId())
                .orElseThrow(() -> new ResourceNotFoundException("Học sinh không tồn tại với ID: " + request.studentId()));

        if (student.getStatus() != User.UserStatus.ACTIVE) {
            throw new IllegalArgumentException("Tài khoản học sinh đang bị khóa");
        }

        boolean isStudent = student.getRoleNames().contains("ROLE_STUDENT");
        if (!isStudent) {
            throw new IllegalArgumentException("User không có vai trò ROLE_STUDENT");
        }

        Classroom classroom = classroomRepository.findById(request.classroomId())
                .orElseThrow(() -> new ResourceNotFoundException("Lớp học không tồn tại với ID: " + request.classroomId()));

        long currentCount = enrollmentRepository.countByClassroomIdAndStatus(classroom.getId(), Enrollment.EnrollmentStatus.ENROLLED);
        if (currentCount >= classroom.getCapacity()) {
            throw new IllegalArgumentException("Lớp học đã đủ sĩ số tối đa (" + classroom.getCapacity() + ")");
        }

        Optional<Enrollment> existingOpt = enrollmentRepository.findByStudentIdAndClassroomId(student.getId(), classroom.getId());
        Enrollment enrollment;

        if (existingOpt.isPresent()) {
            enrollment = existingOpt.get();
            if (enrollment.getStatus() == Enrollment.EnrollmentStatus.ENROLLED) {
                throw new DuplicateResourceException("Học sinh đã được ghi danh vào lớp học này");
            }
            // Re-enroll
            enrollment.setStatus(Enrollment.EnrollmentStatus.ENROLLED);
            enrollment.setCancelledAt(null);
        } else {
            enrollment = new Enrollment();
            enrollment.setStudent(student);
            enrollment.setClassroom(classroom);
            enrollment.setStatus(Enrollment.EnrollmentStatus.ENROLLED);
        }

        Enrollment saved = enrollmentRepository.save(enrollment);
        return enrollmentMapper.toResponse(saved);
    }

    @Transactional
    public EnrollmentResponse cancelEnrollment(Long id) {
        Enrollment enrollment = enrollmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ghi danh không tồn tại với ID: " + id));

        enrollment.setStatus(Enrollment.EnrollmentStatus.CANCELLED);
        enrollment.setCancelledAt(LocalDateTime.now());

        Enrollment saved = enrollmentRepository.save(enrollment);
        return enrollmentMapper.toResponse(saved);
    }
}
