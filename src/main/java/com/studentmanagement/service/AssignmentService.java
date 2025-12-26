package com.studentmanagement.service;

import com.studentmanagement.dto.AssignmentDTO;
import com.studentmanagement.model.Assignment;
import com.studentmanagement.model.StudentProfile;
import com.studentmanagement.repository.AssignmentRepository;
import com.studentmanagement.repository.StudentProfileRepository;
import com.studentmanagement.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
// @RequiredArgsConstructor - replaced with manual constructor
public class AssignmentService {

    private final SecurityUtil securityUtil;
    private final AssignmentRepository assignmentRepository;
    private final StudentProfileRepository studentProfileRepository;
    
    public AssignmentService(SecurityUtil securityUtil, AssignmentRepository assignmentRepository,
                             StudentProfileRepository studentProfileRepository) {
        this.securityUtil = securityUtil;
        this.assignmentRepository = assignmentRepository;
        this.studentProfileRepository = studentProfileRepository;
    }

    @Transactional(readOnly = true)
    public List<AssignmentDTO> getAssignments() {
        StudentProfile studentProfile = getCurrentStudentProfile();
        
        // Get all courses the student is enrolled in
        List<Long> courseIds = studentProfile.getEnrolledCourses().stream()
                .map(course -> course.getId())
                .collect(Collectors.toList());

        LocalDateTime now = LocalDateTime.now();
        List<Assignment> assignments = assignmentRepository.findUpcomingAssignmentsByStudent(
                studentProfile.getId(), now);

        return assignments.stream()
                .map(AssignmentDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<AssignmentDTO> getAssignmentsByCourse(Long courseId) {
        StudentProfile studentProfile = getCurrentStudentProfile();
        
        // Verify student is enrolled in the course
        boolean isEnrolled = studentProfile.getEnrolledCourses().stream()
                .anyMatch(course -> course.getId().equals(courseId));
        
        if (!isEnrolled) {
            throw new RuntimeException("Student is not enrolled in this course");
        }

        LocalDateTime now = LocalDateTime.now();
        List<Assignment> assignments = assignmentRepository.findUpcomingAssignments(courseId, now);

        return assignments.stream()
                .map(AssignmentDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public AssignmentDTO getAssignment(Long assignmentId) {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));

        return AssignmentDTO.fromEntity(assignment);
    }

    private StudentProfile getCurrentStudentProfile() {
        return studentProfileRepository.findByUserId(securityUtil.getCurrentUserId())
                .orElseThrow(() -> new RuntimeException("Student profile not found"));
    }
}

