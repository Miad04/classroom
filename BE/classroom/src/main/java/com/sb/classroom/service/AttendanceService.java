package com.sb.classroom.service;

import com.sb.classroom.dto.attendance.AttendanceReportResponse;
import com.sb.classroom.dto.attendance.AttendanceResponse;
import com.sb.classroom.dto.attendance.BulkMarkAttendanceRequest;
import com.sb.classroom.dto.attendance.MarkAttendanceItemRequest;
import com.sb.classroom.exception.ResourceNotFoundException;
import com.sb.classroom.mapper.AttendanceMapper;
import com.sb.classroom.model.Attendance;
import com.sb.classroom.model.Enrollment;
import com.sb.classroom.model.Timetable;
import com.sb.classroom.model.User;
import com.sb.classroom.repository.AttendanceRepository;
import com.sb.classroom.repository.EnrollmentRepository;
import com.sb.classroom.repository.TimetableRepository;
import com.sb.classroom.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final TimetableRepository timetableRepository;
    private final UserRepository userRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final AttendanceMapper attendanceMapper;

    @Transactional(readOnly = true)
    public List<AttendanceResponse> getAttendances(Long timetableId, LocalDate date, Long studentId) {
        List<Attendance> list;
        if (timetableId != null && date != null) {
            list = attendanceRepository.findByTimetableIdAndDate(timetableId, date);
            if (studentId != null) {
                list = list.stream().filter(a -> a.getStudent().getId().equals(studentId)).toList();
            }
        } else if (studentId != null) {
            list = attendanceRepository.findByStudentId(studentId);
            if (timetableId != null) {
                list = list.stream().filter(a -> a.getTimetable().getId().equals(timetableId)).toList();
            }
        } else if (timetableId != null) {
            list = attendanceRepository.findByTimetableId(timetableId);
        } else {
            list = attendanceRepository.findAll();
        }

        return attendanceMapper.toResponseList(list);
    }

    @Transactional
    public List<AttendanceResponse> markAttendances(BulkMarkAttendanceRequest request, String markedByUsername) {
        User markedBy = userRepository.findByUsername(markedByUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Người dùng không tồn tại: " + markedByUsername));

        Timetable timetable = timetableRepository.findById(request.timetableId())
                .orElseThrow(() -> new ResourceNotFoundException("Thời khóa biểu không tồn tại với ID: " + request.timetableId()));

        List<Attendance> attendancesToSave = new ArrayList<>();

        for (MarkAttendanceItemRequest item : request.items()) {
            User student = userRepository.findById(item.studentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Học sinh không tồn tại với ID: " + item.studentId()));

            Attendance.AttendanceStatus status;
            try {
                status = Attendance.AttendanceStatus.valueOf(item.status().toUpperCase());
            } catch (IllegalArgumentException e) {
                throw new IllegalArgumentException("Trạng thái điểm danh không hợp lệ: " + item.status());
            }

            Optional<Attendance> existingOpt = attendanceRepository.findByTimetableIdAndStudentIdAndDate(
                    timetable.getId(),
                    student.getId(),
                    request.date()
            );

            Attendance attendance;
            if (existingOpt.isPresent()) {
                attendance = existingOpt.get();
                attendance.setStatus(status);
                attendance.setNote(item.note());
                attendance.setMarkedBy(markedBy);
            } else {
                attendance = new Attendance();
                attendance.setTimetable(timetable);
                attendance.setStudent(student);
                attendance.setDate(request.date());
                attendance.setStatus(status);
                attendance.setNote(item.note());
                attendance.setMarkedBy(markedBy);
            }

            attendancesToSave.add(attendance);
        }

        List<Attendance> saved = attendanceRepository.saveAll(attendancesToSave);
        return attendanceMapper.toResponseList(saved);
    }

    @Transactional(readOnly = true)
    public List<AttendanceReportResponse> getAttendanceReport(Long classroomId, Long studentId) {
        List<AttendanceReportResponse> report = new ArrayList<>();

        if (classroomId != null && studentId != null) {
            User student = userRepository.findById(studentId)
                    .orElseThrow(() -> new ResourceNotFoundException("Học sinh không tồn tại với ID: " + studentId));
            List<Attendance> attendances = attendanceRepository.findByTimetableClassroomIdAndStudentId(classroomId, studentId);
            report.add(calculateReport(student, attendances));
        } else if (classroomId != null) {
            List<Enrollment> enrollments = enrollmentRepository.findByClassroomIdAndStatus(classroomId, Enrollment.EnrollmentStatus.ENROLLED);
            for (Enrollment enrollment : enrollments) {
                User student = enrollment.getStudent();
                List<Attendance> attendances = attendanceRepository.findByTimetableClassroomIdAndStudentId(classroomId, student.getId());
                report.add(calculateReport(student, attendances));
            }
        } else if (studentId != null) {
            User student = userRepository.findById(studentId)
                    .orElseThrow(() -> new ResourceNotFoundException("Học sinh không tồn tại với ID: " + studentId));
            List<Attendance> attendances = attendanceRepository.findByStudentId(studentId);
            report.add(calculateReport(student, attendances));
        }

        return report;
    }

    private AttendanceReportResponse calculateReport(User student, List<Attendance> attendances) {
        long total = attendances.size();
        long present = attendances.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT).count();
        long absent = attendances.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.ABSENT).count();
        long excused = attendances.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.EXCUSED).count();
        long late = attendances.stream().filter(a -> a.getStatus() == Attendance.AttendanceStatus.LATE).count();

        double rate = 0.0;
        if (total > 0) {
            rate = BigDecimal.valueOf((present + late) * 100.0 / total)
                    .setScale(1, RoundingMode.HALF_UP)
                    .doubleValue();
        }

        return new AttendanceReportResponse(
                student.getId(),
                student.getUsername(),
                student.getFullName() != null ? student.getFullName() : student.getUsername(),
                total,
                present,
                absent,
                excused,
                late,
                rate
        );
    }
}
