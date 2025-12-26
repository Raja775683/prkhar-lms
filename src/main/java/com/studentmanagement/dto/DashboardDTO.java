package com.studentmanagement.dto;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardDTO {
    private NextClassDTO nextClass;
    private AssignmentsSummaryDTO assignments;
    private AttendanceSummaryDTO attendance;
    private EventsSummaryDTO events;
    private FeesSummaryDTO fees;

    // Manual getters/setters for Java 24 compatibility (Lombok not generating them)
    public NextClassDTO getNextClass() { return nextClass; }
    public void setNextClass(NextClassDTO nextClass) { this.nextClass = nextClass; }
    public AssignmentsSummaryDTO getAssignments() { return assignments; }
    public void setAssignments(AssignmentsSummaryDTO assignments) { this.assignments = assignments; }
    public AttendanceSummaryDTO getAttendance() { return attendance; }
    public void setAttendance(AttendanceSummaryDTO attendance) { this.attendance = attendance; }
    public EventsSummaryDTO getEvents() { return events; }
    public void setEvents(EventsSummaryDTO events) { this.events = events; }
    public FeesSummaryDTO getFees() { return fees; }
    public void setFees(FeesSummaryDTO fees) { this.fees = fees; }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class NextClassDTO {
        private String date;
        private String time;
        private String subject;
        private String room;
        
        // Manual getters/setters
        public String getDate() { return date; }
        public void setDate(String date) { this.date = date; }
        public String getTime() { return time; }
        public void setTime(String time) { this.time = time; }
        public String getSubject() { return subject; }
        public void setSubject(String subject) { this.subject = subject; }
        public String getRoom() { return room; }
        public void setRoom(String room) { this.room = room; }
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AssignmentsSummaryDTO {
        private Long pending;
        private Long upcoming;
        
        // Manual getters/setters
        public Long getPending() { return pending; }
        public void setPending(Long pending) { this.pending = pending; }
        public Long getUpcoming() { return upcoming; }
        public void setUpcoming(Long upcoming) { this.upcoming = upcoming; }
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AttendanceSummaryDTO {
        private Double percentage;
        private Long totalClasses;
        private Long attendedClasses;
        
        // Manual getters/setters
        public Double getPercentage() { return percentage; }
        public void setPercentage(Double percentage) { this.percentage = percentage; }
        public Long getTotalClasses() { return totalClasses; }
        public void setTotalClasses(Long totalClasses) { this.totalClasses = totalClasses; }
        public Long getAttendedClasses() { return attendedClasses; }
        public void setAttendedClasses(Long attendedClasses) { this.attendedClasses = attendedClasses; }
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class EventsSummaryDTO {
        private Long upcoming;
        private Long today;
        
        // Manual getters/setters
        public Long getUpcoming() { return upcoming; }
        public void setUpcoming(Long upcoming) { this.upcoming = upcoming; }
        public Long getToday() { return today; }
        public void setToday(Long today) { this.today = today; }
    }

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FeesSummaryDTO {
        private String status;
        private Double amount;
        private String dueDate;
        
        // Manual getters/setters
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public Double getAmount() { return amount; }
        public void setAmount(Double amount) { this.amount = amount; }
        public String getDueDate() { return dueDate; }
        public void setDueDate(String dueDate) { this.dueDate = dueDate; }
    }
}

