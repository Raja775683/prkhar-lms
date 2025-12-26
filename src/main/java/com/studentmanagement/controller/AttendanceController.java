package com.studentmanagement.controller;

import com.studentmanagement.dto.AttendanceDTO;
import com.studentmanagement.service.AttendanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;
    
    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping
    public ResponseEntity<List<AttendanceDTO>> getAttendance() {
        return ResponseEntity.ok(attendanceService.getAttendance());
    }

    @GetMapping("/statistics")
    public ResponseEntity<AttendanceDTO.AttendanceStatisticsDTO> getStatistics() {
        return ResponseEntity.ok(attendanceService.getStatistics());
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<AttendanceDTO>> getAttendanceByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(attendanceService.getAttendanceByCourse(courseId));
    }
}

