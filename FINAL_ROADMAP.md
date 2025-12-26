# Final Implementation Roadmap

## ✅ Phase 1: Frontend Replacement - COMPLETED

- ✅ Backup created
- ✅ Frontend files replaced
- ✅ Dependencies installed
- ✅ API client setup
- ✅ React Query configured
- ✅ AuthContext created

---

## 🔄 Phase 2: Backend API Development - IN PROGRESS

### Step 2.1: Create DashboardController ⏳ NEXT
**File**: `src/main/java/com/studentmanagement/controller/DashboardController.java`

**Endpoint**: `GET /api/dashboard`
**Response Structure**:
```json
{
  "nextClass": {
    "date": "2025-01-02",
    "time": "08:20",
    "subject": "Semiconductors and opto-electronics lab",
    "room": "Lab 101"
  },
  "assignments": {
    "pending": 3,
    "upcoming": 2
  },
  "attendance": {
    "percentage": 85,
    "totalClasses": 100,
    "attendedClasses": 85
  },
  "events": {
    "upcoming": 2,
    "today": 0
  },
  "fees": {
    "status": "paid",
    "amount": null,
    "dueDate": null
  }
}
```

**Implementation Steps**:
1. Create `DashboardDTO.java`
2. Create `DashboardService.java`
3. Create `DashboardController.java`
4. Query database for:
   - Next upcoming schedule
   - Pending assignments count
   - Attendance statistics
   - Upcoming events count
   - Fees status

---

### Step 2.2: Create StudentController
**File**: `src/main/java/com/studentmanagement/controller/StudentController.java`

**Endpoints**:
- `GET /api/students/profile` - Get current student profile
- `PUT /api/students/profile` - Update profile

**Implementation Steps**:
1. Create `StudentProfileDTO.java`
2. Create `StudentService.java` (or extend existing service)
3. Create `StudentController.java`
4. Use existing `User` and `StudentProfile` entities

---

### Step 2.3: Create FeesController
**File**: `src/main/java/com/studentmanagement/controller/FeesController.java`

**Endpoints**:
- `GET /api/fees` - Get all fees for student
- `GET /api/fees/status` - Get payment status summary

**Note**: Need to check if `Fees` entity exists. If not, may need to create it or use existing structure.

**Implementation Steps**:
1. Check/create `Fees` entity (if needed)
2. Create `FeesDTO.java`
3. Create `FeesService.java`
4. Create `FeesController.java`

---

### Step 2.4: Create AssignmentController
**File**: `src/main/java/com/studentmanagement/controller/AssignmentController.java`

**Endpoints**:
- `GET /api/assignments` - Get all assignments for student
- `GET /api/assignments/{id}` - Get assignment details
- `GET /api/assignments/course/{courseId}` - Get assignments by course

**Implementation Steps**:
1. Create `AssignmentDTO.java` (may already exist)
2. Create `AssignmentService.java`
3. Create `AssignmentController.java`
4. Use existing `Assignment` entity

---

### Step 2.5: Create AttendanceController
**File**: `src/main/java/com/studentmanagement/controller/AttendanceController.java`

**Endpoints**:
- `GET /api/attendance` - Get all attendance records
- `GET /api/attendance/statistics` - Get attendance statistics
- `GET /api/attendance/course/{courseId}` - Get attendance by course

**Implementation Steps**:
1. Create `AttendanceDTO.java`
2. Create `AttendanceService.java`
3. Create `AttendanceController.java`
4. Use existing `Attendance` entity

---

## 🔗 Phase 3: Frontend-Backend Integration

### Step 3.1: Connect Home Component
**File**: `frontend/src/components/Home.tsx`

**Changes Needed**:
1. Import `useQuery` from `@tanstack/react-query`
2. Import `apiClient` from `lib/api`
3. Replace hardcoded `stats` array with API call:
   ```typescript
   const { data: dashboardData, isLoading } = useQuery({
     queryKey: ['dashboard'],
     queryFn: () => apiClient.get('/dashboard'),
   });
   ```
4. Replace hardcoded "Next Class" data
5. Add loading state
6. Add error handling

---

### Step 3.2: Connect Assignments Component
**File**: `frontend/src/components/Assignments.tsx`

**Changes Needed**:
1. Replace hardcoded `assignments` array with API call
2. Use `useQuery` to fetch from `/api/assignments`
3. Add loading skeleton
4. Add error handling

---

### Step 3.3: Connect Attendance Component
**File**: `frontend/src/components/Attendance.tsx`

**Changes Needed**:
1. Replace hardcoded `subjects` array with API call
2. Fetch from `/api/attendance/statistics`
3. Format data for display
4. Add loading/error states

---

### Step 3.4: Connect Events Component
**File**: `frontend/src/components/Events.tsx`

**Changes Needed**:
1. Replace hardcoded `events` array
2. Fetch from `/api/events/upcoming` (already exists!)
3. Format dates properly
4. Add loading/error states

---

### Step 3.5: Connect Fees Component
**File**: `frontend/src/components/Fees.tsx`

**Changes Needed**:
1. Replace hardcoded `feeRecords` array
2. Fetch from `/api/fees`
3. Format currency
4. Add payment functionality (future)

---

### Step 3.6: Connect Profile Component
**File**: `frontend/src/components/Profile.tsx`

**Changes Needed**:
1. Replace hardcoded `profileInfo`
2. Fetch from `/api/students/profile`
3. Add edit functionality
4. Connect to update endpoint

---

## 🗄️ Phase 4: Database Setup

### Step 4.1: Verify Database Connection
- ✅ Database configured: `icloud`
- ✅ Credentials in `application.properties`
- ⏳ Need to verify tables are created

### Step 4.2: Seed Test Data (Optional)
Create test data for:
- Users (admin, teacher, student)
- Courses
- Schedules
- Assignments
- Events
- Attendance records
- Fees (if table exists)

---

## 📝 Implementation Order

### Priority 1 (Critical Path):
1. ✅ Frontend replacement
2. ⏳ **Create DashboardController** ← START HERE
3. ⏳ Connect Home component to Dashboard API
4. ⏳ Test dashboard loads correctly

### Priority 2 (Core Features):
5. ⏳ Create StudentController
6. ⏳ Create AssignmentController
7. ⏳ Create AttendanceController
8. ⏳ Connect respective components

### Priority 3 (Additional Features):
9. ⏳ Create FeesController
10. ⏳ Connect Fees component
11. ⏳ Connect Events component (API already exists)
12. ⏳ Connect Profile component

---

## 🚀 Quick Start Commands

### Start Backend:
```bash
cd /Users/raj/Documents/coding/projects/Campus_Connect
mvn spring-boot:run
```

### Start Frontend:
```bash
cd frontend
npm run dev
```

### Test API:
```bash
# Test dashboard endpoint (after creating it)
curl http://localhost:8080/api/dashboard \
  -H "Authorization: Bearer <token>"
```

---

## 📋 Checklist

### Backend APIs to Create:
- [ ] DashboardController + DashboardService + DashboardDTO
- [ ] StudentController + StudentService + StudentProfileDTO
- [ ] FeesController + FeesService + FeesDTO
- [ ] AssignmentController + AssignmentService + AssignmentDTO
- [ ] AttendanceController + AttendanceService + AttendanceDTO

### Frontend Components to Connect:
- [ ] Home.tsx → Dashboard API
- [ ] Assignments.tsx → Assignments API
- [ ] Attendance.tsx → Attendance API
- [ ] Events.tsx → Events API (exists)
- [ ] Fees.tsx → Fees API
- [ ] Profile.tsx → Student Profile API

---

## 🎯 Current Status

**Frontend**: ✅ 90% Complete - Ready for API integration
**Backend**: ⚠️ 40% Complete - Need 5 more controllers
**Integration**: ⏳ 0% Complete - Ready to start

---

**Next Action**: Create DashboardController to get dashboard data flowing!

