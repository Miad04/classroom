package com.sb.classroom.repository;

import com.sb.classroom.model.Timetable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TimetableRepository extends JpaRepository<Timetable, Long> {
    List<Timetable> findByClassroomId(Long classroomId);
    List<Timetable> findByTeacherId(Long teacherId);
    List<Timetable> findBySubjectId(Long subjectId);

    boolean existsByClassroomIdAndDayOfWeekAndSlot(Long classroomId, Timetable.DayOfWeek dayOfWeek, Timetable.Slot slot);
    boolean existsByTeacherIdAndDayOfWeekAndSlot(Long teacherId, Timetable.DayOfWeek dayOfWeek, Timetable.Slot slot);

    boolean existsByClassroomIdAndDayOfWeekAndSlotAndIdNot(Long classroomId, Timetable.DayOfWeek dayOfWeek, Timetable.Slot slot, Long id);
    boolean existsByTeacherIdAndDayOfWeekAndSlotAndIdNot(Long teacherId, Timetable.DayOfWeek dayOfWeek, Timetable.Slot slot, Long id);
}
