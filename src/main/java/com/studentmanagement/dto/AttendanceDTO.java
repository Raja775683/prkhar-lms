package com.studentmanagement.dto;

import com.studentmanagement.model.Attendance;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AttendanceDTO {
    private Long id;
    private Long studentId;
    private Long courseId;
    private String courseCode;
    private String courseName;
    private LocalDate date;
    private Attendance.AttendanceStatus status;
    private String notes;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AttendanceStatisticsDTO {
        private Double overallPercentage;
        private Long totalClasses;
        private Long attendedClasses;
        private List<CourseAttendanceDTO> courseWiseAttendance;
        
        // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
        public Double getOverallPercentage() { return overallPercentage; }
        public void setOverallPercentage(Double overallPercentage) { this.overallPercentage = overallPercentage; }
        public Long getTotalClasses() { return totalClasses; }
        public void setTotalClasses(Long totalClasses) { this.totalClasses = totalClasses; }
        public Long getAttendedClasses() { return attendedClasses; }
        public void setAttendedClasses(Long attendedClasses) { this.attendedClasses = attendedClasses; }
        public List<CourseAttendanceDTO> getCourseWiseAttendance() { return courseWiseAttendance; }
        public void setCourseWiseAttendance(List<CourseAttendanceDTO> courseWiseAttendance) { this.courseWiseAttendance = courseWiseAttendance; }
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CourseAttendanceDTO {
        private Long courseId;
        private String courseCode;
        private String courseName;
        private Long present;
        private Long total;
        private Double percentage;
        
        // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
        public Long getCourseId() { return courseId; }
        public void setCourseId(Long courseId) { this.courseId = courseId; }
        public String getCourseCode() { return courseCode; }
        public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
        public String getCourseName() { return courseName; }
        public void setCourseName(String courseName) { this.courseName = courseName; }
        public Long getPresent() { return present; }
        public void setPresent(Long present) { this.present = present; }
        public Long getTotal() { return total; }
        public void setTotal(Long total) { this.total = total; }
        public Double getPercentage() { return percentage; }
        public void setPercentage(Double percentage) { this.percentage = percentage; }
    }

    // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }
    public Attendance.AttendanceStatus getStatus() { return status; }
    public void setStatus(Attendance.AttendanceStatus status) { this.status = status; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    
    public static AttendanceDTO fromEntity(Attendance attendance) {
        AttendanceDTO dto = new AttendanceDTO();
        dto.setId(attendance.getId());
        dto.setStudentId(attendance.getStudent() != null ? attendance.getStudent().getId() : null);
        dto.setCourseId(attendance.getCourse() != null ? attendance.getCourse().getId() : null);
        dto.setCourseCode(attendance.getCourse() != null ? attendance.getCourse().getCourseCode() : null);
        dto.setCourseName(attendance.getCourse() != null ? attendance.getCourse().getName() : null);
        dto.setDate(attendance.getDate());
        dto.setStatus(attendance.getStatus());
        dto.setNotes(attendance.getNotes());
        return dto;
    }
}

