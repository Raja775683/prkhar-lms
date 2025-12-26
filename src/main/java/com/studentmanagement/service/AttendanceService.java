package com.studentmanagement.service;

import com.studentmanagement.dto.AttendanceDTO;
import com.studentmanagement.model.Attendance;
import com.studentmanagement.model.Course;
import com.studentmanagement.model.StudentProfile;
import com.studentmanagement.repository.AttendanceRepository;
import com.studentmanagement.repository.StudentProfileRepository;
import com.studentmanagement.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
// @RequiredArgsConstructor - replaced with manual constructor
public class AttendanceService {

    private final SecurityUtil securityUtil;
    private final AttendanceRepository attendanceRepository;
    private final StudentProfileRepository studentProfileRepository;
    
    public AttendanceService(SecurityUtil securityUtil, AttendanceRepository attendanceRepository,
                             StudentProfileRepository studentProfileRepository) {
        this.securityUtil = securityUtil;
        this.attendanceRepository = attendanceRepository;
        this.studentProfileRepository = studentProfileRepository;
    }

    @Transactional(readOnly = true)
    public List<AttendanceDTO> getAttendance() {
        StudentProfile studentProfile = getCurrentStudentProfile();
        List<Attendance> attendanceRecords = attendanceRepository.findByStudentId(studentProfile.getId());

        return attendanceRecords.stream()
                .map(AttendanceDTO::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public AttendanceDTO.AttendanceStatisticsDTO getStatistics() {
        StudentProfile studentProfile = getCurrentStudentProfile();
        List<Attendance> allAttendance = attendanceRepository.findByStudentId(studentProfile.getId());

        // Calculate overall statistics
        long totalClasses = allAttendance.size();
        long attendedClasses = allAttendance.stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                .count();
        double overallPercentage = totalClasses > 0 ? (attendedClasses * 100.0 / totalClasses) : 0.0;

        // Calculate course-wise statistics
        Map<Course, List<Attendance>> attendanceByCourse = allAttendance.stream()
                .collect(Collectors.groupingBy(Attendance::getCourse));

        List<AttendanceDTO.CourseAttendanceDTO> courseWiseAttendance = attendanceByCourse.entrySet().stream()
                .map(entry -> {
                    Course course = entry.getKey();
                    List<Attendance> courseAttendance = entry.getValue();
                    
                    long courseTotal = courseAttendance.size();
                    long coursePresent = courseAttendance.stream()
                            .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                            .count();
                    double coursePercentage = courseTotal > 0 ? (coursePresent * 100.0 / courseTotal) : 0.0;

                    AttendanceDTO.CourseAttendanceDTO dto = new AttendanceDTO.CourseAttendanceDTO();
                    dto.setCourseId(course.getId());
                    dto.setCourseCode(course.getCourseCode());
                    dto.setCourseName(course.getName());
                    dto.setPresent(coursePresent);
                    dto.setTotal(courseTotal);
                    dto.setPercentage(coursePercentage);
                    return dto;
                })
                .collect(Collectors.toList());

        AttendanceDTO.AttendanceStatisticsDTO dto = new AttendanceDTO.AttendanceStatisticsDTO();
        dto.setOverallPercentage(overallPercentage);
        dto.setTotalClasses(totalClasses);
        dto.setAttendedClasses(attendedClasses);
        dto.setCourseWiseAttendance(courseWiseAttendance);
        return dto;
    }

    @Transactional(readOnly = true)
    public List<AttendanceDTO> getAttendanceByCourse(Long courseId) {
        StudentProfile studentProfile = getCurrentStudentProfile();
        List<Attendance> attendanceRecords = attendanceRepository
                .findByStudentIdAndCourseId(studentProfile.getId(), courseId);

        return attendanceRecords.stream()
                .map(AttendanceDTO::fromEntity)
                .collect(Collectors.toList());
    }

    private StudentProfile getCurrentStudentProfile() {
        return studentProfileRepository.findByUserId(securityUtil.getCurrentUserId())
                .orElseThrow(() -> new RuntimeException("Student profile not found"));
    }
}

