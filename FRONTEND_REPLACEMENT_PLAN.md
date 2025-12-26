# Frontend Replacement & Integration Plan

## 📋 Current Situation

### Old Frontend (Current)
- **Build Tool**: Create React App (react-scripts)
- **Language**: JavaScript + TypeScript mix
- **UI Library**: Material-UI
- **State**: Redux Toolkit + React Query
- **Styling**: Material-UI styling

### New Frontend (To Replace)
- **Build Tool**: Vite
- **Language**: TypeScript
- **UI Library**: shadcn/ui (Radix UI)
- **State**: React Router (no Redux/Query yet)
- **Styling**: Tailwind CSS
- **Components**: Home, Assignments, Attendance, Events, Fees, Messages, Profile

---

## 🔄 Migration Strategy

### Option A: Complete Replacement (Recommended)
Replace entire frontend with new code, then add API integration.

### Option B: Gradual Migration
Keep old structure, gradually replace components.

**We'll use Option A** - Complete replacement is cleaner.

---

## 📝 Step-by-Step Execution Plan

### Phase 1: Replace Frontend Files

#### Step 1.1: Remove Old Frontend Source
```bash
cd frontend
rm -rf src public
```

#### Step 1.2: Copy New Frontend Files
```bash
# Copy source files
cp -r "/Users/raj/Downloads/Create Home Page Design/src" .
cp -r "/Users/raj/Downloads/Create Home Page Design/public" .
cp "/Users/raj/Downloads/Create Home Page Design/index.html" .
cp "/Users/raj/Downloads/Create Home Page Design/vite.config.ts" .
```

#### Step 1.3: Merge package.json
**Keep from old**:
- Keep node_modules structure
- Add axios for API calls
- Add @tanstack/react-query for state management
- Keep TypeScript

**Add from new**:
- All Radix UI dependencies
- Tailwind CSS
- Vite build tools
- Lucide icons

#### Step 1.4: Update Build Configuration
- Replace react-scripts with Vite
- Update scripts in package.json
- Configure Vite for API proxy

---

### Phase 2: Add API Integration Layer

#### Step 2.1: Create API Client
**File**: `frontend/src/lib/api.ts`
```typescript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token interceptor
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

#### Step 2.2: Create Auth Context
**File**: `frontend/src/contexts/AuthContext.tsx`
- Replace mock authentication
- Connect to `/api/auth/login`
- Store JWT token
- Provide auth state to components

#### Step 2.3: Create React Query Setup
**File**: `frontend/src/lib/queryClient.ts`
- Setup React Query client
- Configure error handling
- Add query keys

---

### Phase 3: Connect Components to APIs

#### Step 3.1: Home Component (`Home.tsx`)
**API Calls Needed**:
- `GET /api/dashboard` - Dashboard summary
- Replace hardcoded stats with API data

#### Step 3.2: Assignments Component (`Assignments.tsx`)
**API Calls Needed**:
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/course/{courseId}` - Get by course

#### Step 3.3: Events Component (`Events.tsx`)
**API Calls Needed**:
- `GET /api/events/upcoming` - Get upcoming events
- Already exists in backend ✅

#### Step 3.4: Fees Component (`Fees.tsx`)
**API Calls Needed**:
- `GET /api/fees` - Get fees (TO BE CREATED)
- `GET /api/fees/status` - Get payment status (TO BE CREATED)

#### Step 3.5: Attendance Component (`Attendance.tsx`)
**API Calls Needed**:
- `GET /api/attendance` - Get attendance (TO BE CREATED)
- `GET /api/attendance/statistics` - Get stats (TO BE CREATED)

#### Step 3.6: Profile Component (`Profile.tsx`)
**API Calls Needed**:
- `GET /api/students/profile` - Get profile (TO BE CREATED)
- `PUT /api/students/profile` - Update profile (TO BE CREATED)

---

### Phase 4: Create Missing Backend APIs

#### Step 4.1: DashboardController
**Endpoint**: `GET /api/dashboard`
**Response**:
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

#### Step 4.2: StudentController
**Endpoints**:
- `GET /api/students/profile` - Get current student profile
- `PUT /api/students/profile` - Update profile

#### Step 4.3: FeesController
**Endpoints**:
- `GET /api/fees` - Get all fees for student
- `GET /api/fees/status` - Get payment status

#### Step 4.4: AssignmentController
**Endpoints**:
- `GET /api/assignments` - Get all assignments
- `GET /api/assignments/{id}` - Get assignment details

#### Step 4.5: AttendanceController
**Endpoints**:
- `GET /api/attendance` - Get attendance records
- `GET /api/attendance/statistics` - Get statistics

---

## 🚀 Execution Order

1. ✅ **Backup created** - frontend_backup_*
2. ⏳ **Replace frontend files** - Copy new src, public, config files
3. ⏳ **Merge dependencies** - Update package.json
4. ⏳ **Install dependencies** - npm install
5. ⏳ **Create API client** - Setup axios + interceptors
6. ⏳ **Create Auth context** - Replace mock auth
7. ⏳ **Create missing backend controllers** - Dashboard, Student, Fees, Assignment, Attendance
8. ⏳ **Connect components** - Replace hardcoded data with API calls
9. ⏳ **Test integration** - Verify all data loads correctly

---

## 📦 Dependencies to Add

### Required for API Integration:
```json
{
  "axios": "^1.9.0",
  "@tanstack/react-query": "^5.80.6"
}
```

### Already in New Frontend:
- All Radix UI components ✅
- Tailwind CSS ✅
- React Router ✅
- Lucide Icons ✅

---

## ⚠️ Important Notes

1. **Build Tool Change**: Moving from Create React App to Vite
   - Update scripts: `npm run dev` instead of `npm start`
   - Update build: `npm run build` (Vite)
   - Environment variables: `VITE_` prefix instead of `REACT_APP_`

2. **Styling Change**: Material-UI → Tailwind CSS
   - All components use Tailwind classes
   - No Material-UI components

3. **State Management**: Need to add React Query
   - New frontend doesn't have state management
   - We'll add React Query for API calls

4. **Authentication**: Need to implement
   - New frontend has no auth
   - We'll add AuthContext with API integration

---

**Ready to proceed? Let's start replacing files!**

