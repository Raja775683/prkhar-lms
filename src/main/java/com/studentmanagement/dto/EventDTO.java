package com.studentmanagement.dto;

import com.studentmanagement.model.Event;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.util.Set;
import java.util.stream.Collectors;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EventDTO {
    private Long id;
    private String title;
    private String description;
    private String startTime;
    private String endTime;
    private String location;
    private String courseCode;
    private String courseName;
    private Set<Long> participantIds;
    private int participantCount;
    private Event.EventType type;
    private String attachmentUrl;
    private String createdByName;
    private boolean isInterested;

    public static EventDTO fromEntity(Event event) {
        EventDTO dto = new EventDTO();
        dto.setId(event.getId());
        dto.setTitle(event.getTitle());
        dto.setDescription(event.getDescription());
        dto.setStartTime(event.getStartTime().toString());
        dto.setEndTime(event.getEndTime().toString());
        dto.setLocation(event.getLocation());
        dto.setCourseCode(event.getCourse() != null ? event.getCourse().getCourseCode() : null);
        dto.setCourseName(event.getCourse() != null ? event.getCourse().getName() : null);
        dto.setParticipantIds(event.getParticipants().stream()
                        .map(participant -> participant.getId())
                        .collect(Collectors.toSet()));
        dto.setParticipantCount(event.getParticipants().size());
        dto.setType(event.getType());
        dto.setAttachmentUrl(event.getAttachmentUrl());
        dto.setCreatedByName(event.getCreatedBy() != null ? 
                        event.getCreatedBy().getFirstName() + " " + event.getCreatedBy().getLastName() : null);
        return dto;
    }
    
    // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public Set<Long> getParticipantIds() { return participantIds; }
    public void setParticipantIds(Set<Long> participantIds) { this.participantIds = participantIds; }
    public int getParticipantCount() { return participantCount; }
    public void setParticipantCount(int participantCount) { this.participantCount = participantCount; }
    public Event.EventType getType() { return type; }
    public void setType(Event.EventType type) { this.type = type; }
    public String getAttachmentUrl() { return attachmentUrl; }
    public void setAttachmentUrl(String attachmentUrl) { this.attachmentUrl = attachmentUrl; }
    public String getCreatedByName() { return createdByName; }
    public void setCreatedByName(String createdByName) { this.createdByName = createdByName; }
    public boolean isInterested() { return isInterested; }
    public void setInterested(boolean interested) { isInterested = interested; }
} 