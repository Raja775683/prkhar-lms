package com.studentmanagement.service;

import com.studentmanagement.dto.DashboardDTO;
import com.studentmanagement.model.*;
import com.studentmanagement.repository.*;
import com.studentmanagement.util.SecurityUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
public class DashboardService {

    private final SecurityUtil securityUtil;
    private final ScheduleRepository scheduleRepository;
    private final AssignmentRepository assignmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final EventRepository eventRepository;
    private final StudentProfileRepository studentProfileRepository;
    
    public DashboardService(SecurityUtil securityUtil, ScheduleRepository scheduleRepository,
                           AssignmentRepository assignmentRepository, AttendanceRepository attendanceRepository,
                           EventRepository eventRepository, StudentProfileRepository studentProfileRepository) {
        this.securityUtil = securityUtil;
        this.scheduleRepository = scheduleRepository;
        this.assignmentRepository = assignmentRepository;
        this.attendanceRepository = attendanceRepository;
        this.eventRepository = eventRepository;
        this.studentProfileRepository = studentProfileRepository;
    }

    @Transactional(readOnly = true)
    public DashboardDTO getDashboard() {
        User currentUser = securityUtil.getCurrentUser();
        StudentProfile studentProfile = studentProfileRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> new RuntimeException("Student profile not found"));

        DashboardDTO dto = new DashboardDTO();

        // Get next class
        dto.setNextClass(getNextClass(studentProfile.getId()));

        // Get assignments summary
        dto.setAssignments(getAssignmentsSummary(studentProfile.getId()));

        // Get attendance summary
        dto.setAttendance(getAttendanceSummary(studentProfile.getId()));

        // Get events summary
        dto.setEvents(getEventsSummary());

        // Get fees summary (placeholder - implement when Fees entity exists)
        DashboardDTO.FeesSummaryDTO feesSummary = new DashboardDTO.FeesSummaryDTO();
        feesSummary.setStatus("paid");
        feesSummary.setAmount(null);
        feesSummary.setDueDate(null);
        dto.setFees(feesSummary);

        return dto;
    }

    private DashboardDTO.NextClassDTO getNextClass(Long studentId) {
        LocalDate today = LocalDate.now();
        DayOfWeek todayDay = today.getDayOfWeek();
        LocalTime now = LocalTime.now();

        // Get schedules for today and upcoming days
        for (int dayOffset = 0; dayOffset < 7; dayOffset++) {
            DayOfWeek targetDay = todayDay.plus(dayOffset);
            LocalDate targetDate = today.plusDays(dayOffset);

            List<Schedule> schedules = scheduleRepository.findByStudentIdAndDayOfWeek(studentId, targetDay);
            
            for (Schedule schedule : schedules) {
                LocalTime startTime = schedule.getStartTime();
                
                // If today, check if class hasn't started yet
                if (dayOffset == 0 && startTime.isAfter(now)) {
                    return buildNextClassDTO(schedule, targetDate);
                }
                // If future day, return first class
                if (dayOffset > 0) {
                    return buildNextClassDTO(schedule, targetDate);
                }
            }
        }

        return null;
    }

    private DashboardDTO.NextClassDTO buildNextClassDTO(Schedule schedule, LocalDate date) {
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("EEE d MMMM");
        DateTimeFormatter timeFormatter = DateTimeFormatter.ofPattern("h:mm a");

        DashboardDTO.NextClassDTO dto = new DashboardDTO.NextClassDTO();
        dto.setDate(date.format(dateFormatter));
        dto.setTime(schedule.getStartTime().format(timeFormatter) + " - " + 
                      schedule.getEndTime().format(timeFormatter));
        dto.setSubject(schedule.getCourse() != null ? schedule.getCourse().getName() : "");
        dto.setRoom(schedule.getRoom() != null ? schedule.getRoom() : "");
        return dto;
    }

    private DashboardDTO.AssignmentsSummaryDTO getAssignmentsSummary(Long studentId) {
        LocalDateTime now = LocalDateTime.now();
        List<Assignment> upcomingAssignments = assignmentRepository.findUpcomingAssignmentsByStudent(studentId, now);
        
        long pending = upcomingAssignments.stream()
                .filter(a -> a.getDueDate().isAfter(now) && a.getDueDate().isBefore(now.plusDays(7)))
                .count();
        
        long totalUpcoming = upcomingAssignments.size();

        DashboardDTO.AssignmentsSummaryDTO dto = new DashboardDTO.AssignmentsSummaryDTO();
        dto.setPending(pending);
        dto.setUpcoming(totalUpcoming);
        return dto;
    }

    private DashboardDTO.AttendanceSummaryDTO getAttendanceSummary(Long studentId) {
        List<Attendance> allAttendance = attendanceRepository.findByStudentId(studentId);
        
        long totalClasses = allAttendance.size();
        long attendedClasses = allAttendance.stream()
                .filter(a -> a.getStatus() == Attendance.AttendanceStatus.PRESENT)
                .count();
        
        double percentage = totalClasses > 0 ? (attendedClasses * 100.0 / totalClasses) : 0.0;

        DashboardDTO.AttendanceSummaryDTO dto = new DashboardDTO.AttendanceSummaryDTO();
        dto.setPercentage(percentage);
        dto.setTotalClasses(totalClasses);
        dto.setAttendedClasses(attendedClasses);
        return dto;
    }

    private DashboardDTO.EventsSummaryDTO getEventsSummary() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime endOfToday = LocalDate.now().atTime(23, 59, 59);
        
        List<Event> upcomingEvents = eventRepository.findByStartTimeAfter(now);
        long upcoming = upcomingEvents.size();
        
        long today = upcomingEvents.stream()
                .filter(e -> e.getStartTime().isBefore(endOfToday))
                .count();

        DashboardDTO.EventsSummaryDTO dto = new DashboardDTO.EventsSummaryDTO();
        dto.setUpcoming(upcoming);
        dto.setToday(today);
        return dto;
    }
}

