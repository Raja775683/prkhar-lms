# Implementation Roadmap

## 🎯 Goals
1. Replace frontend code with new code from file
2. Connect frontend to MySQL database via Java backend APIs
3. Fetch real data: timetable, student info, events, fees, etc.

---

## 📋 Phase 1: Frontend Replacement

### Step 1.1: Backup Current Frontend
- [ ] Create backup of current `frontend/src` directory
- [ ] Document current component structure
- [ ] Save current `package.json` dependencies

### Step 1.2: Prepare New Frontend Code
- [ ] **ACTION NEEDED**: User provides new frontend code file
- [ ] Review new frontend structure
- [ ] Compare dependencies with current `package.json`
- [ ] Identify missing dependencies

### Step 1.3: Replace Frontend Files
- [ ] Replace `frontend/src` directory with new code
- [ ] Update `package.json` if needed
- [ ] Install new dependencies: `npm install`
- [ ] Verify no build errors: `npm run build`

### Step 1.4: Verify Frontend Structure
- [ ] Check if new frontend has:
  - [ ] API client configuration
  - [ ] Environment variables setup
  - [ ] Component structure
  - [ ] Routing configuration

---

## 📋 Phase 2: Database Connection Setup

### Step 2.1: Verify Database Configuration
- [ ] Check MySQL is running
- [ ] Verify database exists: `icloud` (from application.properties)
- [ ] Test database connection
- [ ] Verify credentials in `application.properties`

**Current Config:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/icloud
spring.datasource.username=root
spring.datasource.password=Raja#775683
```

### Step 2.2: Database Schema Setup
- [ ] Run Spring Boot application to auto-create tables
- [ ] Verify tables created:
  - [ ] `users`
  - [ ] `courses`
  - [ ] `assignments`
  - [ ] `events`
  - [ ] `schedules`
  - [ ] `attendance`
  - [ ] `grades`
  - [ ] `student_profiles`
- [ ] Check table relationships

### Step 2.3: Seed Test Data (Optional)
- [ ] Create test users (admin, teacher, student)
- [ ] Create test courses
- [ ] Create test events
- [ ] Create test schedules
- [ ] Create test assignments
- [ ] Create test fees data (if fee table exists)

---

## 📋 Phase 3: Backend API Development

### Step 3.1: Review Existing Controllers
**Current Controllers:**
- ✅ `AuthController` - Authentication endpoints
- ✅ `EventController` - Event management
- ✅ `ScheduleController` - Schedule/timetable
- ✅ `AnalyticsController` - Analytics

**Missing Controllers Needed:**
- [ ] `StudentController` - Student info endpoints
- [ ] `FeesController` - Fees management endpoints
- [ ] `AssignmentController` - Assignment endpoints
- [ ] `AttendanceController` - Attendance endpoints
- [ ] `DashboardController` - Dashboard data aggregation

### Step 3.2: Create Missing Controllers

#### 3.2.1: StudentController
**Endpoints Needed:**
- [ ] `GET /api/students/profile` - Get current student profile
- [ ] `GET /api/students/{id}` - Get student by ID
- [ ] `PUT /api/students/profile` - Update student profile
- [ ] `GET /api/students/courses` - Get student's enrolled courses

#### 3.2.2: FeesController
**Endpoints Needed:**
- [ ] `GET /api/fees` - Get all fees for current student
- [ ] `GET /api/fees/{id}` - Get fee details
- [ ] `POST /api/fees/{id}/pay` - Pay fee
- [ ] `GET /api/fees/status` - Get payment status

#### 3.2.3: AssignmentController
**Endpoints Needed:**
- [ ] `GET /api/assignments` - Get all assignments
- [ ] `GET /api/assignments/{id}` - Get assignment details
- [ ] `GET /api/assignments/course/{courseId}` - Get assignments by course
- [ ] `POST /api/assignments/{id}/submit` - Submit assignment

#### 3.2.4: AttendanceController
**Endpoints Needed:**
- [ ] `GET /api/attendance` - Get attendance records
- [ ] `GET /api/attendance/course/{courseId}` - Get attendance by course
- [ ] `GET /api/attendance/statistics` - Get attendance statistics

#### 3.2.5: DashboardController
**Endpoints Needed:**
- [ ] `GET /api/dashboard` - Get dashboard summary data
  - Next class
  - Pending assignments count
  - Attendance percentage
  - Upcoming events count
  - Fees status

### Step 3.3: Create Missing Services

#### 3.3.1: StudentService
- [ ] Get student profile logic
- [ ] Update profile logic
- [ ] Get enrolled courses logic

#### 3.3.2: FeesService
- [ ] Calculate fees logic
- [ ] Payment processing logic
- [ ] Fee status logic

#### 3.3.3: AssignmentService
- [ ] Get assignments logic
- [ ] Submission logic
- [ ] Grade retrieval logic

#### 3.3.4: AttendanceService
- [ ] Attendance tracking logic
- [ ] Statistics calculation logic

#### 3.3.5: DashboardService
- [ ] Aggregate dashboard data
- [ ] Next class calculation
- [ ] Statistics aggregation

### Step 3.4: Create Missing DTOs
- [ ] `StudentProfileDTO` - Student profile data transfer
- [ ] `FeesDTO` - Fees data transfer
- [ ] `AssignmentDTO` - Assignment data transfer
- [ ] `AttendanceDTO` - Attendance data transfer
- [ ] `DashboardDTO` - Dashboard summary data transfer

---

## 📋 Phase 4: Frontend-Backend Integration

### Step 4.1: Configure API Base URL
- [ ] Create/Update `frontend/.env` file:
  ```env
  REACT_APP_API_URL=http://localhost:8080/api
  ```
- [ ] Verify API client uses correct base URL
- [ ] Test API connection

### Step 4.2: Update Authentication
- [ ] Replace mock authentication in `AuthContext.js`
- [ ] Connect to `/api/auth/login` endpoint
- [ ] Store JWT token in localStorage
- [ ] Add token to API requests
- [ ] Handle token expiration

### Step 4.3: Connect Dashboard
- [ ] Connect `Dashboard.js` to `/api/dashboard`
- [ ] Replace mock data with API calls
- [ ] Handle loading states
- [ ] Handle error states

### Step 4.4: Connect Profile Page
- [ ] Connect `Profile.js` to `/api/students/profile`
- [ ] Replace mock data with API calls
- [ ] Add profile update functionality

### Step 4.5: Connect Events Page
- [ ] Verify `Events.tsx` connects to `/api/events`
- [ ] Test event fetching
- [ ] Test event filtering/search

### Step 4.6: Connect Schedule/Timetable
- [ ] Connect `Schedule.js` to `/api/schedules`
- [ ] Display timetable data
- [ ] Add day/week view

### Step 4.7: Connect Assignments
- [ ] Connect `Assignments.js` to `/api/assignments`
- [ ] Display assignment list
- [ ] Add submission functionality

### Step 4.8: Connect Attendance
- [ ] Connect `Attendance.js` to `/api/attendance`
- [ ] Display attendance records
- [ ] Show attendance statistics

### Step 4.9: Connect Fees
- [ ] Connect `Fees.js` to `/api/fees`
- [ ] Display fees list
- [ ] Add payment functionality

---

## 📋 Phase 5: Testing & Validation

### Step 5.1: Backend Testing
- [ ] Test all API endpoints with Postman/Insomnia
- [ ] Verify database queries return correct data
- [ ] Test authentication flow
- [ ] Test error handling

### Step 5.2: Frontend Testing
- [ ] Test all pages load correctly
- [ ] Test API calls from frontend
- [ ] Test error handling
- [ ] Test loading states
- [ ] Test authentication flow

### Step 5.3: Integration Testing
- [ ] Test complete user flows:
  - [ ] Login → Dashboard
  - [ ] View Profile
  - [ ] View Events
  - [ ] View Schedule
  - [ ] View Assignments
  - [ ] View Attendance
  - [ ] View Fees

### Step 5.4: Data Validation
- [ ] Verify all data displays correctly
- [ ] Check date formatting
- [ ] Check number formatting
- [ ] Verify images/assets load

---

## 📋 Phase 6: Error Handling & Polish

### Step 6.1: Error Handling
- [ ] Add error boundaries
- [ ] Handle API errors gracefully
- [ ] Show user-friendly error messages
- [ ] Add retry logic for failed requests

### Step 6.2: Loading States
- [ ] Add loading spinners
- [ ] Add skeleton loaders
- [ ] Improve UX during data fetching

### Step 6.3: Optimization
- [ ] Optimize API calls (caching)
- [ ] Reduce unnecessary re-renders
- [ ] Optimize bundle size

---

## 🗓️ Estimated Timeline

| Phase | Tasks | Estimated Time |
|-------|-------|----------------|
| Phase 1: Frontend Replacement | 4 steps | 1-2 hours |
| Phase 2: Database Setup | 3 steps | 30 mins - 1 hour |
| Phase 3: Backend API Development | 4 steps | 4-6 hours |
| Phase 4: Frontend-Backend Integration | 9 steps | 6-8 hours |
| Phase 5: Testing & Validation | 4 steps | 2-3 hours |
| Phase 6: Error Handling & Polish | 3 steps | 2-3 hours |
| **Total** | **27 steps** | **15-23 hours** |

---

## 🚀 Quick Start Checklist

### Immediate Actions:
1. [ ] **Provide new frontend code file** (User action required)
2. [ ] Verify MySQL database is running
3. [ ] Start Java backend: `mvn spring-boot:run`
4. [ ] Verify backend is running on port 8080

### Next Steps:
1. [ ] Replace frontend code
2. [ ] Install dependencies
3. [ ] Create missing backend controllers
4. [ ] Connect frontend to APIs
5. [ ] Test everything

---

## 📝 Notes

### Database Schema Notes:
- Database name: `icloud`
- Tables auto-created by Hibernate (`ddl-auto=update`)
- All entities extend `BaseEntity` (has id, createdAt, updatedAt)

### API Endpoints Structure:
```
/api/auth/*          - Authentication
/api/events/*        - Events
/api/schedules/*     - Timetable/Schedule
/api/students/*      - Student info (TO BE CREATED)
/api/fees/*          - Fees (TO BE CREATED)
/api/assignments/*   - Assignments (TO BE CREATED)
/api/attendance/*    - Attendance (TO BE CREATED)
/api/dashboard/*     - Dashboard data (TO BE CREATED)
```

### Frontend API Client:
- Base URL: `http://localhost:8080/api`
- Token stored in: `localStorage.getItem('token')`
- Token sent in header: `Authorization: Bearer <token>`

---

## 🔧 Tools Needed

- MySQL Workbench / MySQL CLI
- Postman / Insomnia (API testing)
- Browser DevTools (Frontend debugging)
- IDE (VS Code / IntelliJ)

---

**Ready to start? Let's begin with Phase 1!**

