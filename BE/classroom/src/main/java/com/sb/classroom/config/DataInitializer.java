package com.sb.classroom.config;

import com.sb.classroom.model.*;
import com.sb.classroom.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final SubjectRepository subjectRepository;
    private final ClassroomRepository classroomRepository;
    private final TimetableRepository timetableRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // ==========================================
        // 1. Seed Roles for Classroom System
        // ==========================================
        Role adminRole = roleRepository.findByName("ROLE_ADMIN")
                .orElseGet(() -> roleRepository.save(Role.builder().name("ROLE_ADMIN").build()));

        Role teacherRole = roleRepository.findByName("ROLE_TEACHER")
                .orElseGet(() -> roleRepository.save(Role.builder().name("ROLE_TEACHER").build()));

        Role studentRole = roleRepository.findByName("ROLE_STUDENT")
                .orElseGet(() -> roleRepository.save(Role.builder().name("ROLE_STUDENT").build()));

        Role schedulerRole = roleRepository.findByName("ROLE_SCHEDULER")
                .orElseGet(() -> roleRepository.save(Role.builder().name("ROLE_SCHEDULER").build()));

        // ==========================================
        // 2. Seed Default Users
        // ==========================================
        // Admin
        if (!userRepository.existsByUsername("admin")) {
            User admin = User.builder()
                    .username("admin")
                    .email("admin@classroom.com")
                    .fullName("Nguyễn Quản Trị")
                    .phone("0901234567")
                    .password(passwordEncoder.encode("admin123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            admin.addRole(adminRole);
            userRepository.save(admin);
            log.info("Initialized admin account: admin / admin123");
        }

        // Scheduler
        User schedulerUser = userRepository.findByUsername("scheduler").orElse(null);
        if (schedulerUser == null) {
            schedulerUser = User.builder()
                    .username("scheduler")
                    .email("scheduler@classroom.com")
                    .fullName("Trần Xếp Lịch")
                    .phone("0902345678")
                    .password(passwordEncoder.encode("scheduler123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            schedulerUser.addRole(schedulerRole);
            schedulerUser = userRepository.save(schedulerUser);
            log.info("Initialized scheduler account: scheduler / scheduler123");
        }

        // Teachers
        User teacherNam = userRepository.findByUsername("gv_nam").orElse(null);
        if (teacherNam == null) {
            teacherNam = User.builder()
                    .username("gv_nam")
                    .email("gv_nam@classroom.com")
                    .fullName("Thầy Lê Hoài Nam")
                    .phone("0912345678")
                    .password(passwordEncoder.encode("teacher123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            teacherNam.addRole(teacherRole);
            teacherNam = userRepository.save(teacherNam);
            log.info("Initialized teacher account: gv_nam / teacher123");
        }

        User teacherHuong = userRepository.findByUsername("gv_huong").orElse(null);
        if (teacherHuong == null) {
            teacherHuong = User.builder()
                    .username("gv_huong")
                    .email("gv_huong@classroom.com")
                    .fullName("Cô Phạm Thu Hương")
                    .phone("0913456789")
                    .password(passwordEncoder.encode("teacher123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            teacherHuong.addRole(teacherRole);
            teacherHuong = userRepository.save(teacherHuong);
            log.info("Initialized teacher account: gv_huong / teacher123");
        }

        User teacherMinh = userRepository.findByUsername("gv_minh").orElse(null);
        if (teacherMinh == null) {
            teacherMinh = User.builder()
                    .username("gv_minh")
                    .email("gv_minh@classroom.com")
                    .fullName("Thầy Vũ Đức Minh")
                    .phone("0914567890")
                    .password(passwordEncoder.encode("teacher123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            teacherMinh.addRole(teacherRole);
            teacherMinh = userRepository.save(teacherMinh);
            log.info("Initialized teacher account: gv_minh / teacher123");
        }

        // Students
        User studentAn = userRepository.findByUsername("hs_an").orElse(null);
        if (studentAn == null) {
            studentAn = User.builder()
                    .username("hs_an")
                    .email("hs_an@classroom.com")
                    .fullName("Nguyễn Văn An")
                    .phone("0981111111")
                    .password(passwordEncoder.encode("student123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            studentAn.addRole(studentRole);
            studentAn = userRepository.save(studentAn);
            log.info("Initialized student account: hs_an / student123");
        }

        User studentBinh = userRepository.findByUsername("hs_binh").orElse(null);
        if (studentBinh == null) {
            studentBinh = User.builder()
                    .username("hs_binh")
                    .email("hs_binh@classroom.com")
                    .fullName("Trần Thị Bình")
                    .phone("0982222222")
                    .password(passwordEncoder.encode("student123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            studentBinh.addRole(studentRole);
            studentBinh = userRepository.save(studentBinh);
            log.info("Initialized student account: hs_binh / student123");
        }

        User studentCuong = userRepository.findByUsername("hs_cuong").orElse(null);
        if (studentCuong == null) {
            studentCuong = User.builder()
                    .username("hs_cuong")
                    .email("hs_cuong@classroom.com")
                    .fullName("Lê Quốc Cường")
                    .phone("0983333333")
                    .password(passwordEncoder.encode("student123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            studentCuong.addRole(studentRole);
            studentCuong = userRepository.save(studentCuong);
            log.info("Initialized student account: hs_cuong / student123");
        }

        User studentDung = userRepository.findByUsername("hs_dung").orElse(null);
        if (studentDung == null) {
            studentDung = User.builder()
                    .username("hs_dung")
                    .email("hs_dung@classroom.com")
                    .fullName("Phạm Mỹ Dung")
                    .phone("0984444444")
                    .password(passwordEncoder.encode("student123"))
                    .status(User.UserStatus.ACTIVE)
                    .build();
            studentDung.addRole(studentRole);
            studentDung = userRepository.save(studentDung);
            log.info("Initialized student account: hs_dung / student123");
        }

        // ==========================================
        // 3. Seed Subjects
        // ==========================================
        Subject subJava = subjectRepository.findByCode("JAVA101").orElseGet(() ->
                subjectRepository.save(new Subject(null, "JAVA101", "Lập trình Java căn bản")));

        Subject subReact = subjectRepository.findByCode("REACT201").orElseGet(() ->
                subjectRepository.save(new Subject(null, "REACT201", "Phát triển Web Frontend với ReactJS")));

        Subject subDb = subjectRepository.findByCode("DB301").orElseGet(() ->
                subjectRepository.save(new Subject(null, "DB301", "Thiết kế và Quản trị Cơ sở dữ liệu")));

        Subject subSpring = subjectRepository.findByCode("SPRING302").orElseGet(() ->
                subjectRepository.save(new Subject(null, "SPRING302", "Xây dựng RESTful API với Spring Boot")));

        // ==========================================
        // 4. Seed Classrooms
        // ==========================================
        Classroom classJava01 = classroomRepository.findByCode("CLASS-JAVA-01").orElseGet(() -> {
            Classroom c = new Classroom();
            c.setCode("CLASS-JAVA-01");
            c.setStatus(Classroom.ClassStatus.STUDYING);
            c.setStartDate(LocalDate.now().minusDays(15));
            c.setEndDate(LocalDate.now().plusDays(45));
            c.setCapacity(30);
            return classroomRepository.save(c);
        });

        Classroom classWeb02 = classroomRepository.findByCode("CLASS-WEB-02").orElseGet(() -> {
            Classroom c = new Classroom();
            c.setCode("CLASS-WEB-02");
            c.setStatus(Classroom.ClassStatus.STUDYING);
            c.setStartDate(LocalDate.now().minusDays(5));
            c.setEndDate(LocalDate.now().plusDays(55));
            c.setCapacity(25);
            return classroomRepository.save(c);
        });

        Classroom classDb03 = classroomRepository.findByCode("CLASS-DB-03").orElseGet(() -> {
            Classroom c = new Classroom();
            c.setCode("CLASS-DB-03");
            c.setStatus(Classroom.ClassStatus.PAUSED);
            c.setStartDate(LocalDate.now().minusMonths(2));
            c.setEndDate(LocalDate.now().plusMonths(1));
            c.setCapacity(20);
            return classroomRepository.save(c);
        });

        Classroom classSpring04 = classroomRepository.findByCode("CLASS-SPRING-04").orElseGet(() -> {
            Classroom c = new Classroom();
            c.setCode("CLASS-SPRING-04");
            c.setStatus(Classroom.ClassStatus.FINISHED);
            c.setStartDate(LocalDate.now().minusMonths(4));
            c.setEndDate(LocalDate.now().minusMonths(1));
            c.setCapacity(30);
            return classroomRepository.save(c);
        });

        // ==========================================
        // 5. Seed Timetables
        // ==========================================
        Timetable tt1 = null;
        if (!timetableRepository.existsByClassroomIdAndDayOfWeekAndSlot(classJava01.getId(), Timetable.DayOfWeek.MONDAY, Timetable.Slot.SLOT_1)) {
            tt1 = new Timetable();
            tt1.setClassroom(classJava01);
            tt1.setSubject(subJava);
            tt1.setTeacher(teacherNam);
            tt1.setDayOfWeek(Timetable.DayOfWeek.MONDAY);
            tt1.setSlot(Timetable.Slot.SLOT_1);
            tt1.setRoom("Phòng Lab 101");
            tt1 = timetableRepository.save(tt1);
        }

        Timetable tt2 = null;
        if (!timetableRepository.existsByClassroomIdAndDayOfWeekAndSlot(classJava01.getId(), Timetable.DayOfWeek.WEDNESDAY, Timetable.Slot.SLOT_2)) {
            tt2 = new Timetable();
            tt2.setClassroom(classJava01);
            tt2.setSubject(subJava);
            tt2.setTeacher(teacherNam);
            tt2.setDayOfWeek(Timetable.DayOfWeek.WEDNESDAY);
            tt2.setSlot(Timetable.Slot.SLOT_2);
            tt2.setRoom("Phòng Lab 101");
            tt2 = timetableRepository.save(tt2);
        }

        Timetable tt3 = null;
        if (!timetableRepository.existsByClassroomIdAndDayOfWeekAndSlot(classWeb02.getId(), Timetable.DayOfWeek.TUESDAY, Timetable.Slot.SLOT_3)) {
            tt3 = new Timetable();
            tt3.setClassroom(classWeb02);
            tt3.setSubject(subReact);
            tt3.setTeacher(teacherHuong);
            tt3.setDayOfWeek(Timetable.DayOfWeek.TUESDAY);
            tt3.setSlot(Timetable.Slot.SLOT_3);
            tt3.setRoom("Phòng Lý thuyết 204");
            tt3 = timetableRepository.save(tt3);
        }

        Timetable tt4 = null;
        if (!timetableRepository.existsByClassroomIdAndDayOfWeekAndSlot(classWeb02.getId(), Timetable.DayOfWeek.THURSDAY, Timetable.Slot.SLOT_4)) {
            tt4 = new Timetable();
            tt4.setClassroom(classWeb02);
            tt4.setSubject(subReact);
            tt4.setTeacher(teacherHuong);
            tt4.setDayOfWeek(Timetable.DayOfWeek.THURSDAY);
            tt4.setSlot(Timetable.Slot.SLOT_4);
            tt4.setRoom("Phòng Lab 102");
            tt4 = timetableRepository.save(tt4);
        }

        Timetable tt5 = null;
        if (!timetableRepository.existsByClassroomIdAndDayOfWeekAndSlot(classJava01.getId(), Timetable.DayOfWeek.FRIDAY, Timetable.Slot.SLOT_1)) {
            tt5 = new Timetable();
            tt5.setClassroom(classJava01);
            tt5.setSubject(subDb);
            tt5.setTeacher(teacherMinh);
            tt5.setDayOfWeek(Timetable.DayOfWeek.FRIDAY);
            tt5.setSlot(Timetable.Slot.SLOT_1);
            tt5.setRoom("Phòng Lab 103");
            tt5 = timetableRepository.save(tt5);
        }

        // ==========================================
        // 6. Seed Enrollments
        // ==========================================
        seedEnrollment(studentAn, classJava01, Enrollment.EnrollmentStatus.ENROLLED);
        seedEnrollment(studentBinh, classJava01, Enrollment.EnrollmentStatus.ENROLLED);
        seedEnrollment(studentCuong, classJava01, Enrollment.EnrollmentStatus.ENROLLED);

        seedEnrollment(studentAn, classWeb02, Enrollment.EnrollmentStatus.ENROLLED);
        seedEnrollment(studentDung, classWeb02, Enrollment.EnrollmentStatus.ENROLLED);
        seedEnrollment(studentBinh, classWeb02, Enrollment.EnrollmentStatus.CANCELLED);

        // ==========================================
        // 7. Seed Sample Attendances
        // ==========================================
        List<Timetable> javaTimetables = timetableRepository.findByClassroomId(classJava01.getId());
        if (!javaTimetables.isEmpty()) {
            Timetable targetTt = javaTimetables.get(0);
            LocalDate sampleDate1 = LocalDate.now().minusDays(7);
            LocalDate sampleDate2 = LocalDate.now().minusDays(1);

            seedAttendance(targetTt, studentAn, sampleDate1, Attendance.AttendanceStatus.PRESENT, "Đến đúng giờ", teacherNam);
            seedAttendance(targetTt, studentBinh, sampleDate1, Attendance.AttendanceStatus.LATE, "Muộn 15 phút", teacherNam);
            seedAttendance(targetTt, studentCuong, sampleDate1, Attendance.AttendanceStatus.ABSENT, "Không lý do", teacherNam);

            seedAttendance(targetTt, studentAn, sampleDate2, Attendance.AttendanceStatus.PRESENT, "Đầy đủ", teacherNam);
            seedAttendance(targetTt, studentBinh, sampleDate2, Attendance.AttendanceStatus.EXCUSED, "Báo ốm có phép", teacherNam);
            seedAttendance(targetTt, studentCuong, sampleDate2, Attendance.AttendanceStatus.PRESENT, "Đúng giờ", teacherNam);
        }

        log.info("Finished seeding comprehensive demo data for Classroom Management System!");
    }

    private void seedEnrollment(User student, Classroom classroom, Enrollment.EnrollmentStatus status) {
        if (student != null && classroom != null) {
            if (enrollmentRepository.findByStudentIdAndClassroomId(student.getId(), classroom.getId()).isEmpty()) {
                Enrollment enrollment = new Enrollment();
                enrollment.setStudent(student);
                enrollment.setClassroom(classroom);
                enrollment.setStatus(status);
                enrollmentRepository.save(enrollment);
            }
        }
    }

    private void seedAttendance(Timetable timetable, User student, LocalDate date, Attendance.AttendanceStatus status, String note, User markedBy) {
        if (timetable != null && student != null && markedBy != null) {
            if (attendanceRepository.findByTimetableIdAndStudentIdAndDate(timetable.getId(), student.getId(), date).isEmpty()) {
                Attendance attendance = new Attendance();
                attendance.setTimetable(timetable);
                attendance.setStudent(student);
                attendance.setDate(date);
                attendance.setStatus(status);
                attendance.setNote(note);
                attendance.setMarkedBy(markedBy);
                attendanceRepository.save(attendance);
            }
        }
    }
}

