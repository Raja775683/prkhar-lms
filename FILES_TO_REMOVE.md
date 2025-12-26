# Files to Remove - Cleanup List

## 🎯 Strategy
- **Backend**: Java Spring Boot (REMOVE Node.js backend)
- **Frontend**: Keep JavaScript/TypeScript simple (remove duplicates)
- **Database**: MySQL (already configured)
- **Validation**: Keep ONE validation library (recommend Zod, remove Yup)

---

## 🔴 HIGH PRIORITY - Remove Entire Folders

### 1. **Node.js Backend (Complete Removal)**
**Reason**: Using Java backend as priority. Node.js backend is incomplete and not being used.

**Files/Folders to Delete:**
```
backend/
├── dist/                    # Compiled TypeScript (not needed)
├── logs/                    # Log files (not needed)
├── node_modules/            # Dependencies (not needed)
├── src/                     # Source code (not needed)
│   ├── index.ts
│   ├── middleware/
│   └── utils/
├── package.json
├── package-lock.json
└── tsconfig.json
```

**Total**: Entire `backend/` directory

---

## 🟡 MEDIUM PRIORITY - Remove Duplicate/Unused Files

### 2. **Duplicate Components**

#### 2.1. Remove `Dashboard.tsx` (Keep `Dashboard.js`)
**File**: `frontend/src/components/Dashboard.tsx`
**Reason**: 
- `Dashboard.js` is actively imported in `App.js`
- `Dashboard.tsx` is NOT imported anywhere
- `Dashboard.js` is simpler and currently working

**Action**: Delete `frontend/src/components/Dashboard.tsx`

#### 2.2. Remove `Profile.tsx` (Keep `Profile.js`)
**File**: `frontend/src/components/Profile.tsx`
**Reason**:
- `Profile.js` is actively imported in `App.js`
- `Profile.tsx` is NOT imported anywhere
- `Profile.js` is simpler and currently working

**Action**: Delete `frontend/src/components/Profile.tsx`

---

### 3. **Unused Utility Files**

#### 3.1. Remove `documentation.ts`
**File**: `frontend/src/utils/documentation.ts`
**Reason**:
- Only imported in `Form.tsx` as a decorator (`@DocumentComponent`)
- Decorator is not actually used functionally
- No real documentation generation happening
- Can be re-added later if needed

**Action**: 
1. Delete `frontend/src/utils/documentation.ts`
2. Remove import from `Form.tsx`: `import { DocumentComponent } from '../utils/documentation';`
3. Remove decorator `@DocumentComponent({...})` from Form.tsx

#### 3.2. Remove `codeQuality.ts`
**File**: `frontend/src/utils/codeQuality.ts`
**Reason**:
- Only imported in `Form.tsx` for monitoring hooks
- Hooks (`usePerformanceMonitoring`, `useCodeQualityMonitoring`) are called but don't do anything functional
- No actual metrics being tracked or used
- Can be re-added later if needed

**Action**:
1. Delete `frontend/src/utils/codeQuality.ts`
2. Remove imports from `Form.tsx`: `import { usePerformanceMonitoring, useCodeQualityMonitoring } from '../utils/codeQuality';`
3. Remove hook calls from Form.tsx (lines 116-122)

---

### 4. **Duplicate Validation Library**

#### 4.1. Remove Yup (Keep Zod)
**Files**:
- `frontend/src/utils/validationSchemas.ts`
- `frontend/src/hooks/useForm.ts` (uses Yup)

**Reason**:
- Both Zod and Yup are installed
- `validation.ts` uses Zod (used in Form.tsx)
- `validationSchemas.ts` uses Yup (used in useForm.ts)
- **Recommendation**: Keep Zod (more modern, better TypeScript support)
- Need to migrate `useForm.ts` from Yup to Zod

**Action**:
1. Delete `frontend/src/utils/validationSchemas.ts`
2. Update `frontend/src/hooks/useForm.ts` to use Zod instead of Yup
3. Remove `yup` from `package.json`: `npm uninstall yup @types/yup`

---

### 5. **Duplicate React Query Library**

#### 5.1. Remove `react-query` v3 (Keep `@tanstack/react-query` v5)
**Files**:
- `frontend/src/hooks/useApiQuery.ts` (uses old react-query)
- `frontend/src/utils/queryClient.ts` (uses old react-query)

**Reason**:
- Both `react-query` v3 and `@tanstack/react-query` v5 are installed
- `useApi.ts` uses `@tanstack/react-query` (new version)
- `useApiQuery.ts` and `queryClient.ts` use old `react-query`
- Need to update these files to use new version

**Action**:
1. Update `frontend/src/hooks/useApiQuery.ts` to use `@tanstack/react-query`
2. Update `frontend/src/utils/queryClient.ts` to use `@tanstack/react-query`
3. Remove `react-query` from `package.json`: `npm uninstall react-query`

---

## 🟢 LOW PRIORITY - Cleanup Files

### 6. **Build/Compiled Files**

#### 6.1. Remove Compiled TypeScript (if exists)
**Files**: Any `.js.map` files in frontend
**Reason**: Source maps are generated files, can be regenerated

**Action**: Delete any `.map` files if present

---

### 7. **Log Files**

#### 7.1. Remove Log Files
**Files**:
- `app.log` (root directory)
- Any `.log` files in project

**Reason**: Log files are runtime generated, shouldn't be in version control

**Action**: Delete log files, add to `.gitignore`

---

## 📋 Summary of Files to Remove

### Complete Directories (1)
1. ✅ `backend/` - Entire Node.js backend directory

### Frontend Files (6)
1. ✅ `frontend/src/components/Dashboard.tsx`
2. ✅ `frontend/src/components/Profile.tsx`
3. ✅ `frontend/src/utils/documentation.ts`
4. ✅ `frontend/src/utils/codeQuality.ts`
5. ✅ `frontend/src/utils/validationSchemas.ts`
6. ✅ `frontend/src/hooks/useForm.ts` (needs update, not delete)

### Files Needing Updates (2)
1. ⚠️ `frontend/src/hooks/useApiQuery.ts` - Update to use @tanstack/react-query
2. ⚠️ `frontend/src/utils/queryClient.ts` - Update to use @tanstack/react-query
3. ⚠️ `frontend/src/components/Form.tsx` - Remove documentation/codeQuality imports
4. ⚠️ `frontend/src/hooks/useForm.ts` - Migrate from Yup to Zod

### Package.json Cleanup
1. ✅ Remove `react-query` package
2. ✅ Remove `yup` and `@types/yup` packages

---

## 🚀 Execution Order

### Step 1: Remove Node.js Backend
```bash
rm -rf backend/
```

### Step 2: Remove Duplicate Components
```bash
rm frontend/src/components/Dashboard.tsx
rm frontend/src/components/Profile.tsx
```

### Step 3: Remove Unused Utilities
```bash
rm frontend/src/utils/documentation.ts
rm frontend/src/utils/codeQuality.ts
rm frontend/src/utils/validationSchemas.ts
```

### Step 4: Update Files (Before Removing Packages)
1. Update `useApiQuery.ts` to use `@tanstack/react-query`
2. Update `queryClient.ts` to use `@tanstack/react-query`
3. Update `useForm.ts` to use Zod instead of Yup
4. Update `Form.tsx` to remove documentation/codeQuality imports

### Step 5: Remove NPM Packages
```bash
cd frontend
npm uninstall react-query yup @types/yup
```

### Step 6: Clean Log Files
```bash
rm app.log
# Add to .gitignore: *.log
```

---

## ✅ Verification Checklist

After removal, verify:
- [ ] Frontend still builds: `npm run build`
- [ ] Frontend still runs: `npm start`
- [ ] No import errors in console
- [ ] All components load correctly
- [ ] No TypeScript errors
- [ ] Java backend still works
- [ ] No broken imports

---

## 📝 Notes

1. **Backup First**: Consider committing current state before cleanup
2. **Test After Each Step**: Don't remove everything at once
3. **Form.tsx**: The decorators/hooks can be removed safely - they're not functional
4. **Validation**: Zod is recommended because:
   - Better TypeScript support
   - More modern API
   - Already used in Form.tsx
   - Smaller bundle size
5. **React Query**: New version (`@tanstack/react-query`) has better features and is actively maintained

---

## 🎯 Expected Results

After cleanup:
- ✅ Single backend (Java Spring Boot)
- ✅ No duplicate components
- ✅ Single validation library (Zod)
- ✅ Single React Query version
- ✅ Cleaner codebase
- ✅ Reduced bundle size
- ✅ Easier maintenance

---

**Total Files to Delete**: ~15+ files
**Total Directories to Delete**: 1 (backend/)
**Estimated Cleanup Time**: 30-45 minutes
**Risk Level**: Low (all files are unused or duplicates)

