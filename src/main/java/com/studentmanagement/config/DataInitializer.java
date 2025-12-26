package com.studentmanagement.config;

import com.studentmanagement.model.*;
import com.studentmanagement.repository.*;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {
    
    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final CourseRepository courseRepository;
    private final ScheduleRepository scheduleRepository;
    private final AssignmentRepository assignmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final EventRepository eventRepository;
    private final PasswordEncoder passwordEncoder;
    
    // Manual constructor for Java 24 compatibility (Lombok @RequiredArgsConstructor not generating it)
    public DataInitializer(UserRepository userRepository, StudentProfileRepository studentProfileRepository,
                          CourseRepository courseRepository, ScheduleRepository scheduleRepository,
                          AssignmentRepository assignmentRepository, AttendanceRepository attendanceRepository,
                          EventRepository eventRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.studentProfileRepository = studentProfileRepository;
        this.courseRepository = courseRepository;
        this.scheduleRepository = scheduleRepository;
        this.assignmentRepository = assignmentRepository;
        this.attendanceRepository = attendanceRepository;
        this.eventRepository = eventRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        log.info("Starting data initialization...");

        // Check if data already exists
        if (userRepository.count() > 0) {
            log.info("Data already exists. Skipping initialization.");
            return;
        }

        try {
            // Create Admin User
            User admin = createUser("admin", "admin@college.edu", "Admin", "User", 
                    Set.of(User.UserRole.ROLE_ADMIN));
            userRepository.save(admin);
            log.info("Created admin user");

            // Create Teachers (Instructors from timetable)
            User tomarRahul = createUser("tomar.rahul", "tomar.rahul@college.edu", "Rahul", "Tomar", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(tomarRahul);

            User kumarDevendra = createUser("kumar.devendra", "kumar.devendra@college.edu", "Devendra", "Kumar", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(kumarDevendra);

            User sureshK = createUser("suresh.k", "suresh.k@college.edu", "Suresh", "K", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(sureshK);

            User bishtGarima = createUser("bisht.garima", "bisht.garima@college.edu", "Dr. Garima", "Bisht", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(bishtGarima);

            User singhBrijesh = createUser("singh.brijesh", "singh.brijesh@college.edu", "Dr. Brijesh Kumar", "Singh", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(singhBrijesh);

            User mishraSandeep = createUser("mishra.sandeep", "mishra.sandeep@college.edu", "Dr. Sandeep", "Mishra", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(mishraSandeep);

            User rajVishal = createUser("raj.vishal", "raj.vishal@college.edu", "Vishal", "Raj", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(rajVishal);

            User pandeyChakradhari = createUser("pandey.chakradhari", "pandey.chakradhari@college.edu", "Chakradhari", "Pandey", 
                    Set.of(User.UserRole.ROLE_TEACHER));
            userRepository.save(pandeyChakradhari);

            log.info("Created teacher users");

            // Create Student User - Raja Chaurasiya
            User student1 = createUser("raja.chaurasiya", "raja.chaurasiya@college.edu", "Raja", "Chaurasiya", 
                    Set.of(User.UserRole.ROLE_STUDENT));
            student1.setEnabled(true);
            userRepository.save(student1);

            log.info("Created student user");

            // Create Student Profile - Raja Chaurasiya with actual information
            StudentProfile profile1 = new StudentProfile();
            profile1.setUser(student1);
            profile1.setStudentId("24131010937");
            profile1.setAdmissionNo("24SCSE1010272");
            profile1.setPrn("24131010937");
            profile1.setClassName("B.Tech CSE II 2024-25 Sem III");
            profile1.setDivision("Section-8");
            profile1.setRollNo("24131010937");
            profile1.setProgramme("Bachelor of Technology in Computer Science and Engineering [SCSE101]");
            profile1.setApplicationNo("UG2419445");
            profile1.setDateOfBirth(LocalDate.of(2003, 3, 15));
            profile1.setAddress("College Campus");
            profile1.setPhoneNumber("+91 9876543210");
            studentProfileRepository.save(profile1);
            student1.setStudentProfile(profile1);
            userRepository.save(student1);

            log.info("Created student profile for Raja Chaurasiya");

            // Create Courses (from actual timetable)
            Course course1 = new Course();
            course1.setCourseCode("R1UC308B");
            course1.setName("Data Structures");
            course1.setDescription("Data Structures and Algorithms");
            course1.setCredits(3);
            course1.setTeacher(tomarRahul);
            courseRepository.save(course1);

            Course course2 = new Course();
            course2.setCourseCode("R1UC304C");
            course2.setName("Java Programming");
            course2.setDescription("Java Programming and Object-Oriented Design");
            course2.setCredits(3);
            course2.setTeacher(kumarDevendra);
            courseRepository.save(course2);

            Course course3 = new Course();
            course3.setCourseCode("E2UC302B");
            course3.setName("Database Management System");
            course3.setDescription("Database Management System and SQL");
            course3.setCredits(3);
            course3.setTeacher(sureshK);
            courseRepository.save(course3);

            Course course4 = new Course();
            course4.setCourseCode("R1UC309L");
            course4.setName("Programming Skills with computational maths");
            course4.setDescription("Programming Skills with computational mathematics");
            course4.setCredits(3);
            course4.setTeacher(tomarRahul);
            courseRepository.save(course4);

            Course course5 = new Course();
            course5.setCourseCode("C1UC322T");
            course5.setName("Probability and Statistics");
            course5.setDescription("Probability and Statistics");
            course5.setCredits(3);
            course5.setTeacher(bishtGarima);
            courseRepository.save(course5);

            Course course6 = new Course();
            course6.setCourseCode("R1UC307T");
            course6.setName("Design Thinking");
            course6.setDescription("Design Thinking and Innovation");
            course6.setCredits(2);
            course6.setTeacher(singhBrijesh);
            courseRepository.save(course6);

            Course course7 = new Course();
            course7.setCourseCode("R1UC305T");
            course7.setName("Computer Organization and Architecture");
            course7.setDescription("Computer Organization and Architecture");
            course7.setCredits(3);
            course7.setTeacher(mishraSandeep);
            courseRepository.save(course7);

            Course course8 = new Course();
            course8.setCourseCode("01UA304L");
            course8.setName("Advanced Aptitude Skills");
            course8.setDescription("Advanced Aptitude and Problem Solving Skills");
            course8.setCredits(2);
            course8.setTeacher(rajVishal);
            courseRepository.save(course8);

            log.info("Created courses");

            // Enroll student in all courses
            course1.getEnrolledStudents().add(profile1);
            course2.getEnrolledStudents().add(profile1);
            course3.getEnrolledStudents().add(profile1);
            course4.getEnrolledStudents().add(profile1);
            course5.getEnrolledStudents().add(profile1);
            course6.getEnrolledStudents().add(profile1);
            course7.getEnrolledStudents().add(profile1);
            course8.getEnrolledStudents().add(profile1);
            courseRepository.save(course1);
            courseRepository.save(course2);
            courseRepository.save(course3);
            courseRepository.save(course4);
            courseRepository.save(course5);
            courseRepository.save(course6);
            courseRepository.save(course7);
            courseRepository.save(course8);

            log.info("Enrolled student in courses");

            // Create Schedules (from actual timetable - December 2025)
            // Monday schedules
            createSchedule(course1, DayOfWeek.MONDAY, LocalTime.of(8, 0), LocalTime.of(8, 50), "GU_AI-321");
            createSchedule(course1, DayOfWeek.MONDAY, LocalTime.of(8, 50), LocalTime.of(9, 40), "GU_AI-321");
            createSchedule(course3, DayOfWeek.MONDAY, LocalTime.of(9, 45), LocalTime.of(10, 35), "GU_AI-320");
            createSchedule(course3, DayOfWeek.MONDAY, LocalTime.of(10, 35), LocalTime.of(11, 25), "GU_AI-320");
            createSchedule(course7, DayOfWeek.MONDAY, LocalTime.of(12, 20), LocalTime.of(13, 10), "GU_AI-411");
            createSchedule(course7, DayOfWeek.MONDAY, LocalTime.of(13, 15), LocalTime.of(14, 5), "GU_AI-411");
            createSchedule(course3, DayOfWeek.MONDAY, LocalTime.of(14, 5), LocalTime.of(14, 55), "GU_AI-411");
            createSchedule(course8, DayOfWeek.MONDAY, LocalTime.of(15, 0), LocalTime.of(15, 50), "GU_AI-411");

            // Tuesday schedules
            createSchedule(course2, DayOfWeek.TUESDAY, LocalTime.of(15, 0), LocalTime.of(15, 50), "GU_AI-313");
            createSchedule(course2, DayOfWeek.TUESDAY, LocalTime.of(15, 50), LocalTime.of(16, 40), "GU_AI-313");
            createSchedule(course3, DayOfWeek.TUESDAY, LocalTime.of(16, 45), LocalTime.of(17, 35), "GU_AI-411");

            // Wednesday schedules
            createSchedule(course8, DayOfWeek.WEDNESDAY, LocalTime.of(11, 30), LocalTime.of(12, 20), "GU_AI-422");
            createSchedule(course8, DayOfWeek.WEDNESDAY, LocalTime.of(12, 20), LocalTime.of(13, 10), "GU_AI-422");
            createSchedule(course5, DayOfWeek.WEDNESDAY, LocalTime.of(14, 5), LocalTime.of(14, 55), "GU_AI-513");
            createSchedule(course1, DayOfWeek.WEDNESDAY, LocalTime.of(15, 0), LocalTime.of(15, 50), "GU_AI-322");

            // Thursday schedules
            createSchedule(course6, DayOfWeek.THURSDAY, LocalTime.of(9, 45), LocalTime.of(10, 35), "GU_AI-524");
            createSchedule(course4, DayOfWeek.THURSDAY, LocalTime.of(10, 35), LocalTime.of(11, 25), "GU_AI-311");
            createSchedule(course4, DayOfWeek.THURSDAY, LocalTime.of(11, 30), LocalTime.of(12, 20), "GU_AI-311");
            createSchedule(course5, DayOfWeek.THURSDAY, LocalTime.of(13, 15), LocalTime.of(14, 5), "GU_AI-411");
            createSchedule(course2, DayOfWeek.THURSDAY, LocalTime.of(14, 5), LocalTime.of(14, 55), "GU_AI-411");
            createSchedule(course2, DayOfWeek.THURSDAY, LocalTime.of(15, 0), LocalTime.of(15, 50), "GU_AI-411");

            // Friday schedules
            createSchedule(course1, DayOfWeek.FRIDAY, LocalTime.of(8, 0), LocalTime.of(8, 50), "GU_AI-524");
            createSchedule(course1, DayOfWeek.FRIDAY, LocalTime.of(8, 50), LocalTime.of(9, 40), "GU_AI-524");
            createSchedule(course6, DayOfWeek.FRIDAY, LocalTime.of(9, 45), LocalTime.of(10, 35), "GU_AI-524");
            createSchedule(course4, DayOfWeek.FRIDAY, LocalTime.of(10, 35), LocalTime.of(11, 25), "GU_AI-311");
            createSchedule(course4, DayOfWeek.FRIDAY, LocalTime.of(11, 30), LocalTime.of(12, 20), "GU_AI-311");

            log.info("Created schedules");

            // Create Assignments
            createAssignment(course1, "Data Structures Assignment 1", 
                    "Implement linked list and binary tree operations", 
                    LocalDateTime.now().plusDays(7), Assignment.AssignmentType.HOMEWORK);
            
            createAssignment(course2, "Java Programming Project", 
                    "Build a console-based application using OOP concepts", 
                    LocalDateTime.now().plusDays(10), Assignment.AssignmentType.PROJECT);
            
            createAssignment(course3, "Database Design Assignment", 
                    "Design ER diagram and normalize database", 
                    LocalDateTime.now().plusDays(5), Assignment.AssignmentType.HOMEWORK);

            log.info("Created assignments");

            // Create Attendance Records (for current semester)
            createAttendanceRecords(profile1, course1, 18, 22);
            createAttendanceRecords(profile1, course2, 20, 24);
            createAttendanceRecords(profile1, course3, 19, 22);
            createAttendanceRecords(profile1, course4, 21, 24);
            createAttendanceRecords(profile1, course5, 17, 20);
            createAttendanceRecords(profile1, course6, 15, 18);
            createAttendanceRecords(profile1, course7, 18, 20);
            createAttendanceRecords(profile1, course8, 16, 18);

            log.info("Created attendance records");

            // Create Events
            Event event1 = new Event();
            event1.setTitle("Technical Symposium 2025");
            event1.setDescription("Annual technical symposium showcasing student projects");
            event1.setStartTime(LocalDateTime.of(2025, 1, 4, 9, 0));
            event1.setEndTime(LocalDateTime.of(2025, 1, 4, 17, 0));
            event1.setLocation("Main Auditorium");
            event1.setType(Event.EventType.EXTRA_CURRICULAR);
            event1.setCourse(course1);
            event1.setCreatedBy(tomarRahul);
            event1.getParticipants().add(student1);
            eventRepository.save(event1);

            Event event2 = new Event();
            event2.setTitle("Final Year Project Presentation");
            event2.setDescription("Final year students present their projects");
            event2.setStartTime(LocalDateTime.of(2025, 1, 13, 10, 0));
            event2.setEndTime(LocalDateTime.of(2025, 1, 13, 16, 0));
            event2.setLocation("CSE Department");
            event2.setType(Event.EventType.CLASS_EVENT);
            event2.setCourse(course2);
            event2.setCreatedBy(kumarDevendra);
            event2.getParticipants().add(student1);
            eventRepository.save(event2);

            log.info("Created events");

            log.info("Data initialization completed successfully!");
            log.info("Student credentials:");
            log.info("  Email: raja.chaurasiya@college.edu");
            log.info("  Password: password123");
            log.info("  Student ID: 24131010937");
            log.info("  Admission No: 24SCSE1010272");

        } catch (Exception e) {
            log.error("Error during data initialization", e);
        }
    }

    private User createUser(String username, String email, String firstName, String lastName, 
                           Set<User.UserRole> roles) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setPassword(passwordEncoder.encode("password123"));
        user.setRoles(roles);
        user.setEnabled(true);
        return user;
    }

    private void createSchedule(Course course, DayOfWeek day, LocalTime start, LocalTime end, String room) {
        Schedule schedule = new Schedule();
        schedule.setCourse(course);
        schedule.setDayOfWeek(day);
        schedule.setStartTime(start);
        schedule.setEndTime(end);
        schedule.setRoom(room);
        scheduleRepository.save(schedule);
    }

    private void createAssignment(Course course, String title, String description, 
                                 LocalDateTime dueDate, Assignment.AssignmentType type) {
        Assignment assignment = new Assignment();
        assignment.setTitle(title);
        assignment.setDescription(description);
        assignment.setCourse(course);
        assignment.setDueDate(dueDate);
        assignment.setTotalPoints(100);
        assignment.setType(type);
        assignmentRepository.save(assignment);
    }

    private void createAttendanceRecords(StudentProfile student, Course course, int present, int total) {
        LocalDate startDate = LocalDate.now().minusDays(60);
        int presentCount = 0;
        
        for (int i = 0; i < total; i++) {
            LocalDate date = startDate.plusDays(i * 2); // Classes every 2 days
            Attendance.AttendanceStatus status;
            
            if (presentCount < present) {
                status = Attendance.AttendanceStatus.PRESENT;
                presentCount++;
            } else {
                status = Attendance.AttendanceStatus.ABSENT;
            }

            Attendance attendance = new Attendance();
            attendance.setStudent(student);
            attendance.setCourse(course);
            attendance.setDate(date);
            attendance.setCheckInTime(LocalDateTime.of(date, LocalTime.of(9, 0)));
            attendance.setStatus(status);
            attendanceRepository.save(attendance);
        }
    }
}
