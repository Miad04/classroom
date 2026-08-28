package com.sb.classroom.repository;

import com.sb.classroom.model.Classroom;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClassroomRepository extends JpaRepository<Classroom, Long> {
    Optional<Classroom> findByCode(String code);
    boolean existsByCode(String code);
    List<Classroom> findByStatus(Classroom.ClassStatus status);
}

