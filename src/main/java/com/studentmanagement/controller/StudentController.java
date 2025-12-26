package com.studentmanagement.controller;

import com.studentmanagement.dto.StudentProfileDTO;
import com.studentmanagement.service.StudentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentService studentService;
    
    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/profile")
    public ResponseEntity<StudentProfileDTO> getProfile() {
        return ResponseEntity.ok(studentService.getProfile());
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<StudentProfileDTO> updateProfile(@Valid @RequestBody StudentProfileDTO dto) {
        return ResponseEntity.ok(studentService.updateProfile(dto));
    }
}

