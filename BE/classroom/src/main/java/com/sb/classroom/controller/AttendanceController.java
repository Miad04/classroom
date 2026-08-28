package com.sb.classroom.controller;

import com.sb.classroom.dto.attendance.AttendanceReportResponse;
import com.sb.classroom.dto.attendance.AttendanceResponse;
import com.sb.classroom.dto.attendance.BulkMarkAttendanceRequest;
import com.sb.classroom.service.AttendanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendances")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @GetMapping
    public ResponseEntity<List<AttendanceResponse>> getAttendances(
            @RequestParam(required = false) Long timetableId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam(required = false) Long studentId
    ) {
        return ResponseEntity.ok(attendanceService.getAttendances(timetableId, date, studentId));
    }

    @PostMapping("/mark")
    @PreAuthorize("hasAnyRole('ADMIN', 'TEACHER')")
    public ResponseEntity<List<AttendanceResponse>> markAttendances(
            @Valid @RequestBody BulkMarkAttendanceRequest request,
            Authentication authentication
    ) {
        return ResponseEntity.ok(attendanceService.markAttendances(request, authentication.getName()));
    }

    @GetMapping("/report")
    public ResponseEntity<List<AttendanceReportResponse>> getAttendanceReport(
            @RequestParam(required = false) Long classroomId,
            @RequestParam(required = false) Long studentId
    ) {
        return ResponseEntity.ok(attendanceService.getAttendanceReport(classroomId, studentId));
    }
}
