-- Seed Data for Campus Connect Database
-- This script inserts all necessary data for the student management system

USE icloud;

-- Clear existing data (if any)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE event_participants;
TRUNCATE TABLE course_students;
TRUNCATE TABLE user_roles;
TRUNCATE TABLE events;
TRUNCATE TABLE attendance;
TRUNCATE TABLE assignments;
TRUNCATE TABLE schedules;
TRUNCATE TABLE grades;
TRUNCATE TABLE courses;
TRUNCATE TABLE student_profiles;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- Insert Users
-- Admin User
INSERT INTO users (username, email, firstName, lastName, password, enabled, accountLocked, failedAttempts, createdAt, updatedAt, version)
VALUES ('admin', 'admin@college.edu', 'Admin', 'User', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0);

SET @admin_id = LAST_INSERT_ID();

-- Teacher Users
INSERT INTO users (username, email, firstName, lastName, password, enabled, accountLocked, failedAttempts, createdAt, updatedAt, version)
VALUES 
('tomar.rahul', 'tomar.rahul@college.edu', 'Rahul', 'Tomar', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0),
('kumar.devendra', 'kumar.devendra@college.edu', 'Devendra', 'Kumar', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0),
('suresh.k', 'suresh.k@college.edu', 'Suresh', 'K', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0),
('bisht.garima', 'bisht.garima@college.edu', 'Dr. Garima', 'Bisht', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0),
('singh.brijesh', 'singh.brijesh@college.edu', 'Dr. Brijesh Kumar', 'Singh', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0),
('mishra.sandeep', 'mishra.sandeep@college.edu', 'Dr. Sandeep', 'Mishra', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0),
('raj.vishal', 'raj.vishal@college.edu', 'Vishal', 'Raj', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0),
('pandey.chakradhari', 'pandey.chakradhari@college.edu', 'Chakradhari', 'Pandey', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0);

SET @tomar_rahul_id = (SELECT id FROM users WHERE username = 'tomar.rahul');
SET @kumar_devendra_id = (SELECT id FROM users WHERE username = 'kumar.devendra');
SET @suresh_k_id = (SELECT id FROM users WHERE username = 'suresh.k');
SET @bisht_garima_id = (SELECT id FROM users WHERE username = 'bisht.garima');
SET @singh_brijesh_id = (SELECT id FROM users WHERE username = 'singh.brijesh');
SET @mishra_sandeep_id = (SELECT id FROM users WHERE username = 'mishra.sandeep');
SET @raj_vishal_id = (SELECT id FROM users WHERE username = 'raj.vishal');
SET @pandey_chakradhari_id = (SELECT id FROM users WHERE username = 'pandey.chakradhari');

-- Student User - Raja Chaurasiya
INSERT INTO users (username, email, firstName, lastName, password, enabled, accountLocked, failedAttempts, createdAt, updatedAt, version)
VALUES ('raja.chaurasiya', 'raja.chaurasiya@college.edu', 'Raja', 'Chaurasiya', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 1, 0, 0, NOW(), NOW(), 0);

SET @student_user_id = LAST_INSERT_ID();

-- Insert User Roles
INSERT INTO user_roles (user_id, roles)
VALUES 
(@admin_id, 'ROLE_ADMIN'),
(@tomar_rahul_id, 'ROLE_TEACHER'),
(@kumar_devendra_id, 'ROLE_TEACHER'),
(@suresh_k_id, 'ROLE_TEACHER'),
(@bisht_garima_id, 'ROLE_TEACHER'),
(@singh_brijesh_id, 'ROLE_TEACHER'),
(@mishra_sandeep_id, 'ROLE_TEACHER'),
(@raj_vishal_id, 'ROLE_TEACHER'),
(@pandey_chakradhari_id, 'ROLE_TEACHER'),
(@student_user_id, 'ROLE_STUDENT');

-- Insert Student Profile
INSERT INTO student_profiles (user_id, studentId, admission_no, prn, class_name, division, roll_no, programme, application_no, dateOfBirth, address, phoneNumber, createdAt, updatedAt, version)
VALUES (@student_user_id, '24131010937', '24SCSE1010272', '24131010937', 'B.Tech CSE II 2024-25 Sem III', 'Section-8', '24131010937', 'Bachelor of Technology in Computer Science and Engineering [SCSE101]', 'UG2419445', '2003-03-15', 'College Campus', '+91 9876543210', NOW(), NOW(), 0);

SET @student_profile_id = LAST_INSERT_ID();

-- Insert Courses
INSERT INTO courses (courseCode, name, description, credits, teacher_id, createdAt, updatedAt, version)
VALUES 
('R1UC308B', 'Data Structures', 'Data Structures and Algorithms', 3, @tomar_rahul_id, NOW(), NOW(), 0),
('R1UC304C', 'Java Programming', 'Java Programming and Object-Oriented Design', 3, @kumar_devendra_id, NOW(), NOW(), 0),
('E2UC302B', 'Database Management System', 'Database Management System and SQL', 3, @suresh_k_id, NOW(), NOW(), 0),
('R1UC309L', 'Programming Skills with computational maths', 'Programming Skills with computational mathematics', 3, @tomar_rahul_id, NOW(), NOW(), 0),
('C1UC322T', 'Probability and Statistics', 'Probability and Statistics', 3, @bisht_garima_id, NOW(), NOW(), 0),
('R1UC307T', 'Design Thinking', 'Design Thinking and Innovation', 2, @singh_brijesh_id, NOW(), NOW(), 0),
('R1UC305T', 'Computer Organization and Architecture', 'Computer Organization and Architecture', 3, @mishra_sandeep_id, NOW(), NOW(), 0),
('01UA304L', 'Advanced Aptitude Skills', 'Advanced Aptitude and Problem Solving Skills', 2, @raj_vishal_id, NOW(), NOW(), 0);

SET @course1_id = (SELECT id FROM courses WHERE courseCode = 'R1UC308B');
SET @course2_id = (SELECT id FROM courses WHERE courseCode = 'R1UC304C');
SET @course3_id = (SELECT id FROM courses WHERE courseCode = 'E2UC302B');
SET @course4_id = (SELECT id FROM courses WHERE courseCode = 'R1UC309L');
SET @course5_id = (SELECT id FROM courses WHERE courseCode = 'C1UC322T');
SET @course6_id = (SELECT id FROM courses WHERE courseCode = 'R1UC307T');
SET @course7_id = (SELECT id FROM courses WHERE courseCode = 'R1UC305T');
SET @course8_id = (SELECT id FROM courses WHERE courseCode = '01UA304L');

-- Enroll Student in Courses
INSERT INTO course_students (course_id, student_id)
VALUES 
(@course1_id, @student_profile_id),
(@course2_id, @student_profile_id),
(@course3_id, @student_profile_id),
(@course4_id, @student_profile_id),
(@course5_id, @student_profile_id),
(@course6_id, @student_profile_id),
(@course7_id, @student_profile_id),
(@course8_id, @student_profile_id);

-- Insert Schedules (Monday)
INSERT INTO schedules (course_id, dayOfWeek, startTime, endTime, room, createdAt, updatedAt, version)
VALUES 
(@course1_id, 'MONDAY', '08:00:00', '08:50:00', 'GU_AI-321', NOW(), NOW(), 0),
(@course1_id, 'MONDAY', '08:50:00', '09:40:00', 'GU_AI-321', NOW(), NOW(), 0),
(@course3_id, 'MONDAY', '09:45:00', '10:35:00', 'GU_AI-320', NOW(), NOW(), 0),
(@course3_id, 'MONDAY', '10:35:00', '11:25:00', 'GU_AI-320', NOW(), NOW(), 0),
(@course7_id, 'MONDAY', '12:20:00', '13:10:00', 'GU_AI-411', NOW(), NOW(), 0),
(@course7_id, 'MONDAY', '13:15:00', '14:05:00', 'GU_AI-411', NOW(), NOW(), 0),
(@course3_id, 'MONDAY', '14:05:00', '14:55:00', 'GU_AI-411', NOW(), NOW(), 0),
(@course8_id, 'MONDAY', '15:00:00', '15:50:00', 'GU_AI-411', NOW(), NOW(), 0);

-- Tuesday
INSERT INTO schedules (course_id, dayOfWeek, startTime, endTime, room, createdAt, updatedAt, version)
VALUES 
(@course2_id, 'TUESDAY', '15:00:00', '15:50:00', 'GU_AI-313', NOW(), NOW(), 0),
(@course2_id, 'TUESDAY', '15:50:00', '16:40:00', 'GU_AI-313', NOW(), NOW(), 0),
(@course3_id, 'TUESDAY', '16:45:00', '17:35:00', 'GU_AI-411', NOW(), NOW(), 0);

-- Wednesday
INSERT INTO schedules (course_id, dayOfWeek, startTime, endTime, room, createdAt, updatedAt, version)
VALUES 
(@course8_id, 'WEDNESDAY', '11:30:00', '12:20:00', 'GU_AI-422', NOW(), NOW(), 0),
(@course8_id, 'WEDNESDAY', '12:20:00', '13:10:00', 'GU_AI-422', NOW(), NOW(), 0),
(@course5_id, 'WEDNESDAY', '14:05:00', '14:55:00', 'GU_AI-513', NOW(), NOW(), 0),
(@course1_id, 'WEDNESDAY', '15:00:00', '15:50:00', 'GU_AI-322', NOW(), NOW(), 0);

-- Thursday
INSERT INTO schedules (course_id, dayOfWeek, startTime, endTime, room, createdAt, updatedAt, version)
VALUES 
(@course6_id, 'THURSDAY', '09:45:00', '10:35:00', 'GU_AI-524', NOW(), NOW(), 0),
(@course4_id, 'THURSDAY', '10:35:00', '11:25:00', 'GU_AI-311', NOW(), NOW(), 0),
(@course4_id, 'THURSDAY', '11:30:00', '12:20:00', 'GU_AI-311', NOW(), NOW(), 0),
(@course5_id, 'THURSDAY', '13:15:00', '14:05:00', 'GU_AI-411', NOW(), NOW(), 0),
(@course2_id, 'THURSDAY', '14:05:00', '14:55:00', 'GU_AI-411', NOW(), NOW(), 0),
(@course2_id, 'THURSDAY', '15:00:00', '15:50:00', 'GU_AI-411', NOW(), NOW(), 0);

-- Friday
INSERT INTO schedules (course_id, dayOfWeek, startTime, endTime, room, createdAt, updatedAt, version)
VALUES 
(@course1_id, 'FRIDAY', '08:00:00', '08:50:00', 'GU_AI-524', NOW(), NOW(), 0),
(@course1_id, 'FRIDAY', '08:50:00', '09:40:00', 'GU_AI-524', NOW(), NOW(), 0),
(@course6_id, 'FRIDAY', '09:45:00', '10:35:00', 'GU_AI-524', NOW(), NOW(), 0),
(@course4_id, 'FRIDAY', '10:35:00', '11:25:00', 'GU_AI-311', NOW(), NOW(), 0),
(@course4_id, 'FRIDAY', '11:30:00', '12:20:00', 'GU_AI-311', NOW(), NOW(), 0);

-- Insert Assignments
INSERT INTO assignments (course_id, title, description, dueDate, totalPoints, type, createdAt, updatedAt, version)
VALUES 
(@course1_id, 'Data Structures Assignment 1', 'Implement linked list and binary tree operations', DATE_ADD(NOW(), INTERVAL 7 DAY), 100, 'HOMEWORK', NOW(), NOW(), 0),
(@course2_id, 'Java Programming Project', 'Build a console-based application using OOP concepts', DATE_ADD(NOW(), INTERVAL 10 DAY), 100, 'PROJECT', NOW(), NOW(), 0),
(@course3_id, 'Database Design Assignment', 'Design ER diagram and normalize database', DATE_ADD(NOW(), INTERVAL 5 DAY), 100, 'HOMEWORK', NOW(), NOW(), 0);

-- Insert Attendance Records (sample data for last 60 days)
-- Course 1: 18 present out of 22
INSERT INTO attendance (student_id, course_id, date, checkInTime, status, createdAt, updatedAt, version)
SELECT @student_profile_id, @course1_id, DATE_SUB(CURDATE(), INTERVAL (60 - n) DAY), 
       CONCAT(DATE_SUB(CURDATE(), INTERVAL (60 - n) DAY), ' 09:00:00'),
       CASE WHEN n <= 18 THEN 'PRESENT' ELSE 'ABSENT' END,
       NOW(), NOW(), 0
FROM (SELECT @row := @row + 1 AS n FROM (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t1,
      (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t2,
      (SELECT @row := 0) r
      LIMIT 22) numbers;

-- Course 2: 20 present out of 24
INSERT INTO attendance (student_id, course_id, date, checkInTime, status, createdAt, updatedAt, version)
SELECT @student_profile_id, @course2_id, DATE_SUB(CURDATE(), INTERVAL (60 - n) DAY), 
       CONCAT(DATE_SUB(CURDATE(), INTERVAL (60 - n) DAY), ' 09:00:00'),
       CASE WHEN n <= 20 THEN 'PRESENT' ELSE 'ABSENT' END,
       NOW(), NOW(), 0
FROM (SELECT @row := @row + 1 AS n FROM (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t1,
      (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t2,
      (SELECT @row := 0) r
      LIMIT 24) numbers;

-- Course 3: 19 present out of 22
INSERT INTO attendance (student_id, course_id, date, checkInTime, status, createdAt, updatedAt, version)
SELECT @student_profile_id, @course3_id, DATE_SUB(CURDATE(), INTERVAL (60 - n) DAY), 
       CONCAT(DATE_SUB(CURDATE(), INTERVAL (60 - n) DAY), ' 09:00:00'),
       CASE WHEN n <= 19 THEN 'PRESENT' ELSE 'ABSENT' END,
       NOW(), NOW(), 0
FROM (SELECT @row := @row + 1 AS n FROM (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t1,
      (SELECT 0 UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9) t2,
      (SELECT @row := 0) r
      LIMIT 22) numbers;

-- Insert Events
INSERT INTO events (title, description, startTime, endTime, location, course_id, created_by, type, createdAt, updatedAt, version)
VALUES 
('Technical Symposium 2025', 'Annual technical symposium showcasing student projects', '2025-01-04 09:00:00', '2025-01-04 17:00:00', 'Main Auditorium', @course1_id, @tomar_rahul_id, 'EXTRA_CURRICULAR', NOW(), NOW(), 0),
('Final Year Project Presentation', 'Final year students present their projects', '2025-01-13 10:00:00', '2025-01-13 16:00:00', 'CSE Department', @course2_id, @kumar_devendra_id, 'CLASS_EVENT', NOW(), NOW(), 0);

SET @event1_id = (SELECT id FROM events WHERE title = 'Technical Symposium 2025');
SET @event2_id = (SELECT id FROM events WHERE title = 'Final Year Project Presentation');

-- Add student as participant to events
INSERT INTO event_participants (event_id, user_id)
VALUES 
(@event1_id, @student_user_id),
(@event2_id, @student_user_id);

-- Verify data
SELECT 'Users' as TableName, COUNT(*) as Count FROM users
UNION ALL
SELECT 'Student Profiles', COUNT(*) FROM student_profiles
UNION ALL
SELECT 'Courses', COUNT(*) FROM courses
UNION ALL
SELECT 'Schedules', COUNT(*) FROM schedules
UNION ALL
SELECT 'Assignments', COUNT(*) FROM assignments
UNION ALL
SELECT 'Attendance', COUNT(*) FROM attendance
UNION ALL
SELECT 'Events', COUNT(*) FROM events;

