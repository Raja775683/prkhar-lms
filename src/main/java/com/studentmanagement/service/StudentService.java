package com.studentmanagement.service;

import com.studentmanagement.dto.StudentProfileDTO;
import com.studentmanagement.model.StudentProfile;
import com.studentmanagement.model.User;
import com.studentmanagement.repository.StudentProfileRepository;
import com.studentmanagement.repository.UserRepository;
import com.studentmanagement.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class StudentService {
    
    private static final Logger log = LoggerFactory.getLogger(StudentService.class);

    private final SecurityUtil securityUtil;
    private final StudentProfileRepository studentProfileRepository;
    private final UserRepository userRepository;
    
    // Manual constructor for Java 24 compatibility (Lombok @RequiredArgsConstructor not generating it)
    public StudentService(SecurityUtil securityUtil, StudentProfileRepository studentProfileRepository,
                          UserRepository userRepository) {
        this.securityUtil = securityUtil;
        this.studentProfileRepository = studentProfileRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public StudentProfileDTO getProfile() {
        User currentUser = securityUtil.getCurrentUser();
        StudentProfile profile = studentProfileRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        return toDTO(profile, currentUser);
    }

    @Transactional
    public StudentProfileDTO updateProfile(StudentProfileDTO dto) {
        User currentUser = securityUtil.getCurrentUser();
        StudentProfile profile = studentProfileRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        // Update profile fields
        if (dto.getPhoneNumber() != null) {
            profile.setPhoneNumber(dto.getPhoneNumber());
        }
        if (dto.getAddress() != null) {
            profile.setAddress(dto.getAddress());
        }
        if (dto.getDateOfBirth() != null) {
            profile.setDateOfBirth(dto.getDateOfBirth());
        }

        // Update user fields
        if (dto.getFirstName() != null) {
            currentUser.setFirstName(dto.getFirstName());
        }
        if (dto.getLastName() != null) {
            currentUser.setLastName(dto.getLastName());
        }

        userRepository.save(currentUser);
        profile = studentProfileRepository.save(profile);

        return toDTO(profile, currentUser);
    }

    private StudentProfileDTO toDTO(StudentProfile profile, User user) {
        StudentProfileDTO dto = new StudentProfileDTO();
        dto.setId(profile.getId());
        dto.setStudentId(profile.getStudentId());
        dto.setAdmissionNo(profile.getAdmissionNo());
        dto.setPrn(profile.getPrn());
        dto.setClassName(profile.getClassName());
        dto.setDivision(profile.getDivision());
        dto.setRollNo(profile.getRollNo());
        dto.setProgramme(profile.getProgramme());
        dto.setApplicationNo(profile.getApplicationNo());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setEmail(user.getEmail());
        dto.setUsername(user.getUsername());
        dto.setDateOfBirth(profile.getDateOfBirth());
        dto.setAddress(profile.getAddress());
        dto.setPhoneNumber(profile.getPhoneNumber());
        dto.setFullName(user.getFirstName() + " " + user.getLastName());
        return dto;
    }
}

