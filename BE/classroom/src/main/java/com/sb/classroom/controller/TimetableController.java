package com.sb.classroom.controller;

import com.sb.classroom.dto.timetable.CreateTimetableRequest;
import com.sb.classroom.dto.timetable.TimetableResponse;
import com.sb.classroom.dto.timetable.UpdateTimetableRequest;
import com.sb.classroom.service.TimetableService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/timetables")
@RequiredArgsConstructor
public class TimetableController {

    private final TimetableService timetableService;

    @GetMapping
    public ResponseEntity<List<TimetableResponse>> getTimetables(
            @RequestParam(required = false) Long classroomId,
            @RequestParam(required = false) Long teacherId,
            @RequestParam(required = false) Long subjectId
    ) {
        return ResponseEntity.ok(timetableService.getTimetables(classroomId, teacherId, subjectId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TimetableResponse> getTimetableById(@PathVariable Long id) {
        return ResponseEntity.ok(timetableService.getTimetableById(id));
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'SCHEDULER')")
    public ResponseEntity<TimetableResponse> createTimetable(@Valid @RequestBody CreateTimetableRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(timetableService.createTimetable(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SCHEDULER')")
    public ResponseEntity<TimetableResponse> updateTimetable(
            @PathVariable Long id,
            @Valid @RequestBody UpdateTimetableRequest request
    ) {
        return ResponseEntity.ok(timetableService.updateTimetable(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SCHEDULER')")
    public ResponseEntity<Void> deleteTimetable(@PathVariable Long id) {
        timetableService.deleteTimetable(id);
        return ResponseEntity.noContent().build();
    }
}
