package com.sb.classroom.repository;

import com.sb.classroom.model.Enrollment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByClassroomId(Long classroomId);
    List<Enrollment> findByStudentId(Long studentId);
    List<Enrollment> findByClassroomIdAndStatus(Long classroomId, Enrollment.EnrollmentStatus status);
    boolean existsByStudentIdAndClassroomIdAndStatus(Long studentId, Long classroomId, Enrollment.EnrollmentStatus status);
    Optional<Enrollment> findByStudentIdAndClassroomId(Long studentId, Long classroomId);
    long countByClassroomIdAndStatus(Long classroomId, Enrollment.EnrollmentStatus status);
}
