# Testing Guide - Frontend-Backend Integration

## ✅ All Components Connected!

All 6 frontend components are now connected to their respective backend APIs:

1. ✅ **Home.tsx** → `/api/dashboard`
2. ✅ **Assignments.tsx** → `/api/assignments`
3. ✅ **Attendance.tsx** → `/api/attendance/statistics`
4. ✅ **Events.tsx** → `/api/events/upcoming`
5. ✅ **Fees.tsx** → `/api/fees/status`
6. ✅ **Profile.tsx** → `/api/students/profile`

---

## 🧪 Testing Steps

### Step 1: Start Backend
```bash
cd /Users/raj/Documents/coding/projects/Campus_Connect
mvn spring-boot:run
```

**Expected**: Backend starts on `http://localhost:8080`

**Check**: Look for "Started StudentManagementApplication" in console

---

### Step 2: Start Frontend
```bash
cd frontend
npm run dev
```

**Expected**: Frontend starts on `http://localhost:3000`

**Check**: Browser opens automatically or navigate to `http://localhost:3000`

---

### Step 3: Test Each Component

#### 3.1 Home Page (`/`)
**What to check:**
- ✅ Dashboard loads without errors
- ✅ Next class card displays (or shows "No upcoming classes")
- ✅ Stats cards show numbers:
  - Assignments count
  - Attendance percentage
  - Events count
  - Fees status
- ✅ Loading skeleton appears while fetching
- ✅ No console errors

**API Called**: `GET /api/dashboard`

---

#### 3.2 Assignments Page (`/assignments`)
**What to check:**
- ✅ Assignments list loads
- ✅ Each assignment shows:
  - Title
  - Course name/code
  - Due date (formatted)
  - Status badge (urgent/pending/overdue)
- ✅ Loading skeleton appears
- ✅ Empty state if no assignments
- ✅ Error message if API fails

**API Called**: `GET /api/assignments`

---

#### 3.3 Attendance Page (`/attendance`)
**What to check:**
- ✅ Overall attendance percentage displays
- ✅ Total classes and attended classes shown
- ✅ Course-wise breakdown displays:
  - Course name
  - Present/Total counts
  - Percentage with progress bar
- ✅ Loading state
- ✅ Empty state if no records

**API Called**: `GET /api/attendance/statistics`

---

#### 3.4 Events Page (`/events`)
**What to check:**
- ✅ Upcoming events list loads
- ✅ Each event shows:
  - Date card (day/month)
  - Event title
  - Type badge
  - Date and time (formatted)
  - Location
- ✅ Loading skeleton
- ✅ Empty state if no events

**API Called**: `GET /api/events/upcoming`

---

#### 3.5 Fees Page (`/fees`)
**What to check:**
- ✅ Status card shows "All Fees Paid" or "Pending Payments"
- ✅ Fee records list displays:
  - Semester name
  - Amount (formatted as currency)
  - Due date
  - Paid date (if paid)
  - Status badge
- ✅ "Pay Now" button for unpaid fees
- ✅ Loading state
- ✅ Empty state if no records

**API Called**: `GET /api/fees/status`

---

#### 3.6 Profile Page (`/profile`)
**What to check:**
- ✅ Profile header shows:
  - Student name
  - Student ID
- ✅ Personal information cards:
  - Email
  - Phone
  - Address
  - Date of Birth (formatted)
  - Student ID
  - Username
- ✅ Loading state
- ✅ Error handling

**API Called**: `GET /api/students/profile`

---

## 🔍 Common Issues & Solutions

### Issue 1: CORS Error
**Symptom**: Browser console shows CORS error
**Solution**: Check `SecurityConfig.java` has CORS enabled for `http://localhost:3000`

### Issue 2: 401 Unauthorized
**Symptom**: API returns 401
**Solution**: 
- Check if token is being sent in Authorization header
- Verify JWT token is valid
- Check SecurityConfig allows endpoints

### Issue 3: 404 Not Found
**Symptom**: API endpoint not found
**Solution**:
- Verify backend is running
- Check endpoint URL matches controller mapping
- Check API base URL in `.env` file

### Issue 4: Empty Data
**Symptom**: Components show but no data
**Solution**:
- Check database has test data
- Verify student profile exists for current user
- Check API response in Network tab

### Issue 5: Loading Forever
**Symptom**: Loading skeleton never disappears
**Solution**:
- Check browser console for errors
- Verify API is responding
- Check React Query configuration

---

## 📊 API Response Examples

### Dashboard Response
```json
{
  "nextClass": {
    "date": "Thu 2 January",
    "time": "8:20 AM - 10:00 AM",
    "subject": "Semiconductors and opto-electronics lab",
    "room": "Lab 101"
  },
  "assignments": {
    "pending": 3,
    "upcoming": 5
  },
  "attendance": {
    "percentage": 85.5,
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

### Assignments Response
```json
[
  {
    "id": 1,
    "title": "Digital Signal Processing Lab Report",
    "courseCode": "ECE301",
    "courseName": "DSP Lab",
    "dueDate": "2024-12-28T23:59:59",
    "status": "urgent"
  }
]
```

---

## ✅ Success Criteria

All components pass if:
- ✅ No console errors
- ✅ Data displays correctly
- ✅ Loading states work
- ✅ Error states work
- ✅ Empty states work
- ✅ Navigation works between pages
- ✅ Responsive design works

---

## 🚀 Next Steps After Testing

1. **Fix any bugs found**
2. **Add more test data** to database
3. **Enhance error messages** if needed
4. **Add loading animations** if desired
5. **Optimize API calls** (caching, etc.)

---

## 📝 Test Checklist

- [ ] Backend starts successfully
- [ ] Frontend starts successfully
- [ ] Home page loads and displays data
- [ ] Assignments page loads and displays data
- [ ] Attendance page loads and displays data
- [ ] Events page loads and displays data
- [ ] Fees page loads and displays data
- [ ] Profile page loads and displays data
- [ ] Navigation between pages works
- [ ] Loading states appear correctly
- [ ] Error handling works
- [ ] No console errors
- [ ] Responsive design works

---

**Ready to test! Start both servers and navigate through all pages.** 🎉

