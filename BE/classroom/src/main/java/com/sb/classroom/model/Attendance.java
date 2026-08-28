package com.sb.classroom.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


import java.time.LocalDate;


@Entity
@Table(
        name = "attendances",
        uniqueConstraints = {
                @UniqueConstraint(name = "ux_attendance_timetable_student_date",
                        columnNames = {"timetable_id", "student_id", "date"})
        },
        indexes = {
                @Index(name = "ix_attendance_timetable_id", columnList = "timetable_id"),
                @Index(name = "ix_attendance_student_id", columnList = "student_id"),
                @Index(name = "ix_attendance_date", columnList = "date"),
                @Index(name = "ix_attendance_marked_by", columnList = "marked_by")
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Attendance n-1 Timetable (buổi học)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "timetable_id", nullable = false)
    private Timetable timetable;

    // Attendance n-1 User (Student)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private User student;

    @Column(name = "date", nullable = false)
    private LocalDate date;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AttendanceStatus status;

    @Column(length = 255)
    private String note;

    // Attendance n-1 User (người điểm danh – thường là giáo viên)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "marked_by", nullable = false)
    private User markedBy;

    public enum AttendanceStatus {
        PRESENT,    // Có mặt
        ABSENT,     // Vắng không phép
        EXCUSED,    // Vắng có phép
        LATE        // Đi trễ
    }
}
