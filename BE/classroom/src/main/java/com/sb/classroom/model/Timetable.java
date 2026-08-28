package com.sb.classroom.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
        name = "timetables",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "ux_timetable_classroom_slot",
                        columnNames = {"classroom_id", "day_of_week", "slot"}
                ),
                @UniqueConstraint(
                        name = "ux_timetable_teacher_slot",
                        columnNames = {"teacher_id", "day_of_week", "slot"}
                )
        },
        indexes = {
                @Index(name = "ix_timetable_classroom_id", columnList = "classroom_id"),
                @Index(name = "ix_timetable_teacher_id", columnList = "teacher_id"),
                @Index(name = "ix_timetable_subject_id", columnList = "subject_id")
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Timetable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Timetable n-1 Classroom
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "classroom_id", nullable = false)
    private Classroom classroom;

    // Timetable n-1 Subject
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "subject_id", nullable = false)
    private Subject subject;

    // Timetable n-1 User (Teacher)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_id", nullable = false)
    private User teacher;

    @Enumerated(EnumType.STRING)
    @Column(name = "day_of_week", nullable = false)
    private DayOfWeek dayOfWeek;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Slot slot;

    @Column(length = 50)
    private String room;

    // Timetable 1-n Attendance
    @OneToMany(mappedBy = "timetable", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<Attendance> attendances = new ArrayList<>();

    public enum DayOfWeek {
        MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY
    }

    public enum Slot {
        SLOT_1, SLOT_2, SLOT_3, SLOT_4
    }
}