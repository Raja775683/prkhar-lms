# MySQL Database Setup Guide

## ✅ Database Configuration

Your MySQL database is already configured! Here's what's set up:

### Current Configuration
- **Database Name**: `icloud`
- **Host**: `localhost:3306`
- **Username**: `root`
- **Password**: `Raja#775683`
- **Auto-create**: Enabled (`createDatabaseIfNotExist=true`)
- **Table Creation**: Auto (`ddl-auto=update`)

---

## 🚀 Quick Start

### Step 1: Ensure MySQL is Running
```bash
# Check if MySQL is running
mysql --version

# Start MySQL (if not running)
# macOS:
brew services start mysql
# OR
sudo /usr/local/mysql/support-files/mysql.server start

# Linux:
sudo systemctl start mysql

# Windows:
# Start MySQL from Services or MySQL Workbench
```

### Step 2: Verify Database Connection
```bash
# Connect to MySQL
mysql -u root -p

# Enter password when prompted: Raja#775683

# Check if database exists
SHOW DATABASES;

# You should see 'icloud' in the list
```

### Step 3: Start Spring Boot Application
```bash
cd /Users/raj/Documents/coding/projects/Campus_Connect
mvn spring-boot:run
```

**What happens:**
1. ✅ Database `icloud` is created automatically (if it doesn't exist)
2. ✅ All tables are created automatically by Hibernate
3. ✅ Test data is seeded automatically by `DataInitializer`

---

## 📊 Database Schema

### Tables Created Automatically:
- `users` - User accounts (students, teachers, admins)
- `student_profiles` - Student-specific information
- `courses` - Course information
- `schedules` - Class schedules/timetable
- `assignments` - Assignment details
- `attendance` - Attendance records
- `events` - Campus events
- `grades` - Student grades
- `user_roles` - User role mappings
- `course_students` - Course enrollment (many-to-many)
- `event_participants` - Event registration (many-to-many)

---

## 🎓 Test Data Created

### Users Created:
1. **Admin**
   - Email: `admin@college.edu`
   - Username: `admin`
   - Password: `password123`
   - Role: ADMIN

2. **Teacher**
   - Email: `teacher@college.edu`
   - Username: `teacher1`
   - Password: `password123`
   - Role: TEACHER

3. **Student 1** (Raj Kumar)
   - Email: `student1@college.edu`
   - Username: `student1`
   - Password: `password123`
   - Student ID: `ECE2021001`
   - Role: STUDENT

4. **Student 2** (Priya Sharma)
   - Email: `student2@college.edu`
   - Username: `student2`
   - Password: `password123`
   - Student ID: `ECE2021002`
   - Role: STUDENT

5. **Student 3** (Amit Patel)
   - Email: `student3@college.edu`
   - Username: `student3`
   - Password: `password123`
   - Student ID: `ECE2021003`
   - Role: STUDENT

### Courses Created:
1. **ECE301** - Digital Signal Processing (3 credits)
2. **ECE302** - Semiconductors and opto-electronics lab (2 credits)
3. **ECE303** - Computer Architecture (3 credits)
4. **ECE304** - Electronic Circuits (3 credits)
5. **ECE305** - Communication Systems (3 credits)

### Schedules Created:
- ECE302: Thursday 8:20 AM - 10:00 AM (Lab 101)
- ECE301: Monday 10:00 AM - 11:30 AM (Room 201)
- ECE303: Wednesday 9:00 AM - 10:30 AM (Room 202)
- ECE304: Tuesday 11:00 AM - 12:30 PM (Room 203)
- ECE305: Friday 10:00 AM - 11:30 AM (Room 204)

### Assignments Created:
- Digital Signal Processing Lab Report (Due in 3 days)
- Microprocessor Architecture Design (Due in 5 days)
- Circuit Analysis Problem Set (Due in 10 days)

### Attendance Records:
- Student 1 has attendance records for all 5 courses
- Records show ~85% attendance rate

### Events Created:
- Technical Symposium 2025 (Jan 4, 2025)
- Final Year Project Presentation (Jan 13, 2025)

---

## 🔍 Verify Data in MySQL

### Connect to Database:
```bash
mysql -u root -p
USE icloud;
```

### Check Tables:
```sql
SHOW TABLES;
```

### View Student Data:
```sql
-- View all students
SELECT u.email, u.first_name, u.last_name, sp.student_id 
FROM users u 
JOIN student_profiles sp ON u.id = sp.user_id 
WHERE u.id IN (
    SELECT user_id FROM user_roles WHERE roles = 'ROLE_STUDENT'
);

-- View student enrollments
SELECT sp.student_id, c.course_code, c.name 
FROM student_profiles sp
JOIN course_students cs ON sp.id = cs.student_id
JOIN courses c ON cs.course_id = c.id
ORDER BY sp.student_id;
```

### View Schedules:
```sql
SELECT c.course_code, c.name, s.day_of_week, s.start_time, s.end_time, s.room
FROM schedules s
JOIN courses c ON s.course_id = c.id
ORDER BY s.day_of_week, s.start_time;
```

### View Assignments:
```sql
SELECT a.title, c.course_code, a.due_date, a.type
FROM assignments a
JOIN courses c ON a.course_id = c.id
ORDER BY a.due_date;
```

---

## 🧪 Test API Endpoints

### Login as Student:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student1@college.edu",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful"
}
```

### Get Dashboard (with token):
```bash
curl http://localhost:8080/api/dashboard \
  -H "Authorization: Bearer <token_from_login>"
```

### Get Student Profile:
```bash
curl http://localhost:8080/api/students/profile \
  -H "Authorization: Bearer <token_from_login>"
```

### Get Assignments:
```bash
curl http://localhost:8080/api/assignments \
  -H "Authorization: Bearer <token_from_login>"
```

### Get Attendance Statistics:
```bash
curl http://localhost:8080/api/attendance/statistics \
  -H "Authorization: Bearer <token_from_login>"
```

---

## 🔧 Troubleshooting

### Issue 1: Database Connection Failed
**Error**: `Failed to initialize database connection`

**Solutions**:
1. Check MySQL is running: `mysql --version`
2. Verify credentials in `application.properties`
3. Check MySQL port (default: 3306)
4. Ensure MySQL allows connections from localhost

### Issue 2: Tables Not Created
**Error**: No tables in database

**Solutions**:
1. Check `spring.jpa.hibernate.ddl-auto=update` in `application.properties`
2. Check logs for Hibernate SQL output
3. Verify entity classes are scanned: `com.studentmanagement.model`

### Issue 3: Data Not Seeded
**Error**: No test data after startup

**Solutions**:
1. Check `DataInitializer` logs in console
2. Verify no existing data (initializer skips if data exists)
3. Clear database and restart:
   ```sql
   DROP DATABASE icloud;
   CREATE DATABASE icloud;
   ```

### Issue 4: Foreign Key Constraints
**Error**: Foreign key constraint violations

**Solutions**:
1. Ensure data is created in correct order
2. Check `DataInitializer` creates entities in proper sequence
3. Verify relationships are properly set

---

## 📝 Database Connection Test

### Manual Connection Test:
```bash
# Test MySQL connection
mysql -u root -p -h localhost -P 3306

# Enter password: Raja#775683

# Create database manually (if needed)
CREATE DATABASE IF NOT EXISTS icloud;
USE icloud;
```

### From Java Application:
The `DatabaseConfig` class automatically tests the connection on startup. Check logs for:
```
Database connection successful
```

---

## ✅ Verification Checklist

- [ ] MySQL is running
- [ ] Database `icloud` exists
- [ ] Spring Boot application starts without errors
- [ ] Tables are created automatically
- [ ] Test data is seeded
- [ ] Can login with test credentials
- [ ] API endpoints return data
- [ ] Frontend can fetch student information

---

## 🎯 Next Steps

1. **Start Backend**: `mvn spring-boot:run`
2. **Verify Logs**: Check for "Data initialization completed successfully!"
3. **Test Login**: Use `student1@college.edu` / `password123`
4. **Test APIs**: Use the token from login to test endpoints
5. **Start Frontend**: `cd frontend && npm run dev`
6. **View Data**: Navigate through all pages to see student data

---

**Your MySQL database is ready! Just start the Spring Boot application and data will be automatically created.** 🚀

