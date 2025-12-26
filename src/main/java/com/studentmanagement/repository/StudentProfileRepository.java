package com.studentmanagement.repository;

import com.studentmanagement.model.StudentProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {
    Optional<StudentProfile> findByStudentId(String studentId);
    
    @Query("SELECT sp FROM StudentProfile sp WHERE sp.user.id = ?1")
    Optional<StudentProfile> findByUserId(Long userId);
    
    @Query("SELECT sp FROM StudentProfile sp WHERE sp.user.email = ?1")
    Optional<StudentProfile> findByUserEmail(String email);
}

