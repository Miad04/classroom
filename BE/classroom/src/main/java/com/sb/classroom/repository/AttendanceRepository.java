package com.sb.classroom.repository;

import com.sb.classroom.model.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByTimetableIdAndDate(Long timetableId, LocalDate date);
    List<Attendance> findByStudentId(Long studentId);
    List<Attendance> findByTimetableId(Long timetableId);
    List<Attendance> findByTimetableClassroomIdAndStudentId(Long classroomId, Long studentId);
    List<Attendance> findByTimetableClassroomId(Long classroomId);
    Optional<Attendance> findByTimetableIdAndStudentIdAndDate(Long timetableId, Long studentId, LocalDate date);

    long countByTimetableClassroomIdAndStudentIdAndStatus(Long classroomId, Long studentId, Attendance.AttendanceStatus status);
    long countByTimetableClassroomIdAndStudentId(Long classroomId, Long studentId);
}
