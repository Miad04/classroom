-- ============================================================
-- V1__init_schema.sql
-- Initial schema: create all tables from JPA entities
-- ============================================================

-- ------------------------------------------------------------
-- 1. users
-- ------------------------------------------------------------
CREATE TABLE users (
    id         BIGINT          NOT NULL AUTO_INCREMENT,
    username   VARCHAR(50)     NOT NULL,
    password   VARCHAR(255)    NOT NULL,
    email      VARCHAR(255)    NOT NULL,
    full_name  VARCHAR(255),
    phone      VARCHAR(255),
    status     VARCHAR(20)     NOT NULL,   -- ACTIVE | LOCKED
    created_at DATETIME(6),
    updated_at DATETIME(6),

    PRIMARY KEY (id),
    CONSTRAINT ux_users_username UNIQUE (username),
    CONSTRAINT ux_users_email    UNIQUE (email)
);

-- ------------------------------------------------------------
-- 2. roles
-- ------------------------------------------------------------
CREATE TABLE roles (
    id   BIGINT      NOT NULL AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,

    PRIMARY KEY (id),
    CONSTRAINT ux_roles_name UNIQUE (name)
);

-- ------------------------------------------------------------
-- 3. user_roles
-- ------------------------------------------------------------
CREATE TABLE user_roles (
    id          BIGINT   NOT NULL AUTO_INCREMENT,
    user_id     BIGINT   NOT NULL,
    role_id     BIGINT   NOT NULL,
    assigned_at DATETIME(6),

    PRIMARY KEY (id),
    CONSTRAINT ux_user_role        UNIQUE (user_id, role_id),
    CONSTRAINT fk_user_roles_user  FOREIGN KEY (user_id) REFERENCES users (id),
    CONSTRAINT fk_user_roles_role  FOREIGN KEY (role_id) REFERENCES roles (id)
);

CREATE INDEX ix_user_roles_user_id ON user_roles (user_id);
CREATE INDEX ix_user_roles_role_id ON user_roles (role_id);

-- ------------------------------------------------------------
-- 4. refresh_tokens
-- ------------------------------------------------------------
CREATE TABLE refresh_tokens (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    token       TEXT         NOT NULL,
    user_id     BIGINT       NOT NULL,
    expiry_date DATETIME(6),
    revoked     BIT          NOT NULL DEFAULT 0,

    PRIMARY KEY (id),
    CONSTRAINT ux_refresh_tokens_token   UNIQUE (token(512)),
    CONSTRAINT fk_refresh_tokens_user    FOREIGN KEY (user_id) REFERENCES users (id)
);

CREATE INDEX ix_refresh_tokens_user_id ON refresh_tokens (user_id);

-- ------------------------------------------------------------
-- 5. subjects
-- ------------------------------------------------------------
CREATE TABLE subjects (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    code        VARCHAR(255) NOT NULL,
    description VARCHAR(255),

    PRIMARY KEY (id),
    CONSTRAINT ux_subjects_code UNIQUE (code)
);

-- ------------------------------------------------------------
-- 6. classrooms
-- ------------------------------------------------------------
CREATE TABLE classrooms (
    id         BIGINT      NOT NULL AUTO_INCREMENT,
    code       VARCHAR(50) NOT NULL,
    status     VARCHAR(20),                -- STUDYING | PAUSED | FINISHED
    start_date DATE,
    end_date   DATE,
    capacity   INT         NOT NULL,

    PRIMARY KEY (id),
    CONSTRAINT ux_classrooms_code UNIQUE (code)
);

-- ------------------------------------------------------------
-- 7. enrollments
-- ------------------------------------------------------------
CREATE TABLE enrollments (
    id           BIGINT      NOT NULL AUTO_INCREMENT,
    student_id   BIGINT      NOT NULL,
    classroom_id BIGINT      NOT NULL,
    status       VARCHAR(20) NOT NULL,   -- ENROLLED | CANCELLED
    enrolled_at  DATETIME(6),
    cancelled_at DATETIME(6),

    PRIMARY KEY (id),
    CONSTRAINT ux_enrollment_student_classroom  UNIQUE (student_id, classroom_id),
    CONSTRAINT fk_enrollments_student           FOREIGN KEY (student_id)   REFERENCES users      (id),
    CONSTRAINT fk_enrollments_classroom         FOREIGN KEY (classroom_id) REFERENCES classrooms (id)
);

CREATE INDEX ix_enrollment_student_id   ON enrollments (student_id);
CREATE INDEX ix_enrollment_classroom_id ON enrollments (classroom_id);

-- ------------------------------------------------------------
-- 8. timetables
-- ------------------------------------------------------------
CREATE TABLE timetables (
    id           BIGINT      NOT NULL AUTO_INCREMENT,
    classroom_id BIGINT      NOT NULL,
    subject_id   BIGINT      NOT NULL,
    teacher_id   BIGINT      NOT NULL,
    day_of_week  VARCHAR(10) NOT NULL,   -- MONDAY … SATURDAY
    slot         VARCHAR(10) NOT NULL,   -- SLOT_1 … SLOT_4
    room         VARCHAR(50),

    PRIMARY KEY (id),
    CONSTRAINT ux_timetable_classroom_slot  UNIQUE (classroom_id, day_of_week, slot),
    CONSTRAINT ux_timetable_teacher_slot    UNIQUE (teacher_id,   day_of_week, slot),
    CONSTRAINT fk_timetables_classroom      FOREIGN KEY (classroom_id) REFERENCES classrooms (id),
    CONSTRAINT fk_timetables_subject        FOREIGN KEY (subject_id)   REFERENCES subjects   (id),
    CONSTRAINT fk_timetables_teacher        FOREIGN KEY (teacher_id)   REFERENCES users      (id)
);

CREATE INDEX ix_timetable_classroom_id ON timetables (classroom_id);
CREATE INDEX ix_timetable_teacher_id   ON timetables (teacher_id);
CREATE INDEX ix_timetable_subject_id   ON timetables (subject_id);

-- ------------------------------------------------------------
-- 9. attendances
-- ------------------------------------------------------------
CREATE TABLE attendances (
    id           BIGINT       NOT NULL AUTO_INCREMENT,
    timetable_id BIGINT       NOT NULL,
    student_id   BIGINT       NOT NULL,
    date         DATE         NOT NULL,
    status       VARCHAR(10)  NOT NULL,   -- PRESENT | ABSENT | EXCUSED | LATE
    note         VARCHAR(255),
    marked_by    BIGINT       NOT NULL,

    PRIMARY KEY (id),
    CONSTRAINT ux_attendance_timetable_student_date UNIQUE (timetable_id, student_id, date),
    CONSTRAINT fk_attendances_timetable             FOREIGN KEY (timetable_id) REFERENCES timetables (id),
    CONSTRAINT fk_attendances_student               FOREIGN KEY (student_id)   REFERENCES users      (id),
    CONSTRAINT fk_attendances_marked_by             FOREIGN KEY (marked_by)    REFERENCES users      (id)
);

CREATE INDEX ix_attendance_timetable_id ON attendances (timetable_id);
CREATE INDEX ix_attendance_student_id   ON attendances (student_id);
CREATE INDEX ix_attendance_date         ON attendances (date);
CREATE INDEX ix_attendance_marked_by    ON attendances (marked_by);
