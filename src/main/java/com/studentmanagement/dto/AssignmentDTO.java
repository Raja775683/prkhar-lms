package com.studentmanagement.dto;

import com.studentmanagement.model.Assignment;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssignmentDTO {
    private Long id;
    private String title;
    private String description;
    private Long courseId;
    private String courseCode;
    private String courseName;
    private LocalDateTime dueDate;
    private Integer totalPoints;
    private Assignment.AssignmentType type;
    private String attachmentUrl;
    private String status; // pending, upcoming, overdue
    
    // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public LocalDateTime getDueDate() { return dueDate; }
    public void setDueDate(LocalDateTime dueDate) { this.dueDate = dueDate; }
    public Integer getTotalPoints() { return totalPoints; }
    public void setTotalPoints(Integer totalPoints) { this.totalPoints = totalPoints; }
    public Assignment.AssignmentType getType() { return type; }
    public void setType(Assignment.AssignmentType type) { this.type = type; }
    public String getAttachmentUrl() { return attachmentUrl; }
    public void setAttachmentUrl(String attachmentUrl) { this.attachmentUrl = attachmentUrl; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public static AssignmentDTO fromEntity(Assignment assignment) {
        AssignmentDTO dto = new AssignmentDTO();
        dto.setId(assignment.getId());
        dto.setTitle(assignment.getTitle());
        dto.setDescription(assignment.getDescription());
        dto.setCourseId(assignment.getCourse() != null ? assignment.getCourse().getId() : null);
        dto.setCourseCode(assignment.getCourse() != null ? assignment.getCourse().getCourseCode() : null);
        dto.setCourseName(assignment.getCourse() != null ? assignment.getCourse().getName() : null);
        dto.setDueDate(assignment.getDueDate());
        dto.setTotalPoints(assignment.getTotalPoints());
        dto.setType(assignment.getType());
        dto.setAttachmentUrl(assignment.getAttachmentUrl());
        
        // Determine status
        LocalDateTime now = LocalDateTime.now();
        if (assignment.getDueDate().isBefore(now)) {
            dto.setStatus("overdue");
        } else if (assignment.getDueDate().isBefore(now.plusDays(3))) {
            dto.setStatus("urgent");
        } else {
            dto.setStatus("pending");
        }
        
        return dto;
    }
}

