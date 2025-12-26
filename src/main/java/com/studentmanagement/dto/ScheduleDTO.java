package com.studentmanagement.dto;

import com.studentmanagement.model.Schedule;
import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.DayOfWeek;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScheduleDTO {
    private Long id;
    private String courseCode;
    private String courseName;
    private String teacherName;
    private DayOfWeek dayOfWeek;
    private String startTime;
    private String endTime;
    private String room;
    private String notes;

    private static final DateTimeFormatter TIME_FORMATTER = DateTimeFormatter.ofPattern("h:mm a");

    public static ScheduleDTO fromEntity(Schedule schedule) {
        ScheduleDTO dto = new ScheduleDTO();
        dto.setId(schedule.getId());
        dto.setCourseCode(schedule.getCourse().getCourseCode());
        dto.setCourseName(schedule.getCourse().getName());
        dto.setTeacherName(schedule.getCourse().getTeacher().getFirstName() + " " + 
                           schedule.getCourse().getTeacher().getLastName());
        dto.setDayOfWeek(schedule.getDayOfWeek());
        dto.setStartTime(schedule.getStartTime().format(TIME_FORMATTER));
        dto.setEndTime(schedule.getEndTime().format(TIME_FORMATTER));
        dto.setRoom(schedule.getRoom());
        dto.setNotes(schedule.getNotes());
        return dto;
    }
    
    // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCourseCode() { return courseCode; }
    public void setCourseCode(String courseCode) { this.courseCode = courseCode; }
    public String getCourseName() { return courseName; }
    public void setCourseName(String courseName) { this.courseName = courseName; }
    public String getTeacherName() { return teacherName; }
    public void setTeacherName(String teacherName) { this.teacherName = teacherName; }
    public DayOfWeek getDayOfWeek() { return dayOfWeek; }
    public void setDayOfWeek(DayOfWeek dayOfWeek) { this.dayOfWeek = dayOfWeek; }
    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }
    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
    public String getRoom() { return room; }
    public void setRoom(String room) { this.room = room; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
} 