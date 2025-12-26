package com.studentmanagement.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;
import lombok.experimental.SuperBuilder;
import lombok.Builder;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "assignments")
@Getter
@Setter
@SuperBuilder
public class Assignment extends BaseEntity {

    @NotBlank
    private String title;

    @Column(length = 2000)
    private String description;

    @NotNull
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "course_id", nullable = false)
    private Course course;

    @NotNull
    private LocalDateTime dueDate;

    private Integer totalPoints;

    @OneToMany(mappedBy = "assignment", cascade = CascadeType.ALL)
    @Builder.Default
    private Set<Grade> submissions = new HashSet<>();

    @Enumerated(EnumType.STRING)
    private AssignmentType type;

    private String attachmentUrl;

    public Assignment() {
        // Default constructor required by JPA
    }

    public enum AssignmentType {
        HOMEWORK,
        QUIZ,
        PROJECT,
        EXAM,
        ESSAY
    }
    
    // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Course getCourse() { return course; }
    public void setCourse(Course course) { this.course = course; }
    public LocalDateTime getDueDate() { return dueDate; }
    public void setDueDate(LocalDateTime dueDate) { this.dueDate = dueDate; }
    public Integer getTotalPoints() { return totalPoints; }
    public void setTotalPoints(Integer totalPoints) { this.totalPoints = totalPoints; }
    public Set<Grade> getSubmissions() { return submissions; }
    public void setSubmissions(Set<Grade> submissions) { this.submissions = submissions; }
    public AssignmentType getType() { return type; }
    public void setType(AssignmentType type) { this.type = type; }
    public String getAttachmentUrl() { return attachmentUrl; }
    public void setAttachmentUrl(String attachmentUrl) { this.attachmentUrl = attachmentUrl; }
} 