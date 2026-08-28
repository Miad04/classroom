package com.sb.classroom.service;

import com.sb.classroom.dto.timetable.CreateTimetableRequest;
import com.sb.classroom.dto.timetable.TimetableResponse;
import com.sb.classroom.dto.timetable.UpdateTimetableRequest;
import com.sb.classroom.exception.DuplicateResourceException;
import com.sb.classroom.exception.ResourceNotFoundException;
import com.sb.classroom.mapper.TimetableMapper;
import com.sb.classroom.model.Classroom;
import com.sb.classroom.model.Subject;
import com.sb.classroom.model.Timetable;
import com.sb.classroom.model.User;
import com.sb.classroom.repository.ClassroomRepository;
import com.sb.classroom.repository.SubjectRepository;
import com.sb.classroom.repository.TimetableRepository;
import com.sb.classroom.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TimetableService {

    private final TimetableRepository timetableRepository;
    private final ClassroomRepository classroomRepository;
    private final SubjectRepository subjectRepository;
    private final UserRepository userRepository;
    private final TimetableMapper timetableMapper;

    @Transactional(readOnly = true)
    public List<TimetableResponse> getTimetables(Long classroomId, Long teacherId, Long subjectId) {
        List<Timetable> list;
        if (classroomId != null) {
            list = timetableRepository.findByClassroomId(classroomId);
        } else if (teacherId != null) {
            list = timetableRepository.findByTeacherId(teacherId);
        } else if (subjectId != null) {
            list = timetableRepository.findBySubjectId(subjectId);
        } else {
            list = timetableRepository.findAll();
        }

        return timetableMapper.toResponseList(list);
    }

    @Transactional(readOnly = true)
    public TimetableResponse getTimetableById(Long id) {
        Timetable timetable = timetableRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Thời khóa biểu không tồn tại với ID: " + id));
        return timetableMapper.toResponse(timetable);
    }

    @Transactional
    public TimetableResponse createTimetable(CreateTimetableRequest request) {
        Classroom classroom = classroomRepository.findById(request.classroomId())
                .orElseThrow(() -> new ResourceNotFoundException("Lớp học không tồn tại với ID: " + request.classroomId()));

        Subject subject = subjectRepository.findById(request.subjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Môn học không tồn tại với ID: " + request.subjectId()));

        User teacher = userRepository.findById(request.teacherId())
                .orElseThrow(() -> new ResourceNotFoundException("Giáo viên không tồn tại với ID: " + request.teacherId()));

        if (teacher.getStatus() != User.UserStatus.ACTIVE) {
            throw new IllegalArgumentException("Tài khoản giáo viên đang bị khóa");
        }

        if (!teacher.getRoleNames().contains("ROLE_TEACHER")) {
            throw new IllegalArgumentException("User không có vai trò ROLE_TEACHER");
        }

        Timetable.DayOfWeek dayOfWeek;
        Timetable.Slot slot;
        try {
            dayOfWeek = Timetable.DayOfWeek.valueOf(request.dayOfWeek().toUpperCase());
            slot = Timetable.Slot.valueOf(request.slot().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Thứ hoặc Slot không hợp lệ: " + request.dayOfWeek() + ", " + request.slot());
        }

        if (timetableRepository.existsByClassroomIdAndDayOfWeekAndSlot(classroom.getId(), dayOfWeek, slot)) {
            throw new DuplicateResourceException("Lớp học đã có lịch học vào " + dayOfWeek + " (" + slot + ")");
        }

        if (timetableRepository.existsByTeacherIdAndDayOfWeekAndSlot(teacher.getId(), dayOfWeek, slot)) {
            throw new DuplicateResourceException("Giáo viên đã có lịch dạy lớp khác vào " + dayOfWeek + " (" + slot + ")");
        }

        Timetable timetable = new Timetable();
        timetable.setClassroom(classroom);
        timetable.setSubject(subject);
        timetable.setTeacher(teacher);
        timetable.setDayOfWeek(dayOfWeek);
        timetable.setSlot(slot);
        timetable.setRoom(request.room());

        Timetable saved = timetableRepository.save(timetable);
        return timetableMapper.toResponse(saved);
    }

    @Transactional
    public TimetableResponse updateTimetable(Long id, UpdateTimetableRequest request) {
        Timetable timetable = timetableRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Thời khóa biểu không tồn tại với ID: " + id));

        Classroom classroom = classroomRepository.findById(request.classroomId())
                .orElseThrow(() -> new ResourceNotFoundException("Lớp học không tồn tại với ID: " + request.classroomId()));

        Subject subject = subjectRepository.findById(request.subjectId())
                .orElseThrow(() -> new ResourceNotFoundException("Môn học không tồn tại với ID: " + request.subjectId()));

        User teacher = userRepository.findById(request.teacherId())
                .orElseThrow(() -> new ResourceNotFoundException("Giáo viên không tồn tại với ID: " + request.teacherId()));

        if (teacher.getStatus() != User.UserStatus.ACTIVE) {
            throw new IllegalArgumentException("Tài khoản giáo viên đang bị khóa");
        }

        if (!teacher.getRoleNames().contains("ROLE_TEACHER")) {
            throw new IllegalArgumentException("User không có vai trò ROLE_TEACHER");
        }

        Timetable.DayOfWeek dayOfWeek;
        Timetable.Slot slot;
        try {
            dayOfWeek = Timetable.DayOfWeek.valueOf(request.dayOfWeek().toUpperCase());
            slot = Timetable.Slot.valueOf(request.slot().toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Thứ hoặc Slot không hợp lệ: " + request.dayOfWeek() + ", " + request.slot());
        }

        if (timetableRepository.existsByClassroomIdAndDayOfWeekAndSlotAndIdNot(classroom.getId(), dayOfWeek, slot, id)) {
            throw new DuplicateResourceException("Lớp học đã có lịch học vào " + dayOfWeek + " (" + slot + ")");
        }

        if (timetableRepository.existsByTeacherIdAndDayOfWeekAndSlotAndIdNot(teacher.getId(), dayOfWeek, slot, id)) {
            throw new DuplicateResourceException("Giáo viên đã có lịch dạy lớp khác vào " + dayOfWeek + " (" + slot + ")");
        }

        timetable.setClassroom(classroom);
        timetable.setSubject(subject);
        timetable.setTeacher(teacher);
        timetable.setDayOfWeek(dayOfWeek);
        timetable.setSlot(slot);
        timetable.setRoom(request.room());

        Timetable saved = timetableRepository.save(timetable);
        return timetableMapper.toResponse(saved);
    }

    @Transactional
    public void deleteTimetable(Long id) {
        if (!timetableRepository.existsById(id)) {
            throw new ResourceNotFoundException("Thời khóa biểu không tồn tại với ID: " + id);
        }
        timetableRepository.deleteById(id);
    }
}
