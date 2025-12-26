# Quick Removal List - Summary

## 🎯 Files to Delete (Quick Reference)

### 1. Entire Node.js Backend (Priority: HIGH)
```
backend/  ← DELETE ENTIRE FOLDER
```

### 2. Duplicate Components (Priority: HIGH)
```
frontend/src/components/Dashboard.tsx  ← DELETE (keep Dashboard.js)
frontend/src/components/Profile.tsx   ← DELETE (keep Profile.js)
```

### 3. Unused Utilities (Priority: MEDIUM)
```
frontend/src/utils/documentation.ts   ← DELETE
frontend/src/utils/codeQuality.ts     ← DELETE
frontend/src/utils/validationSchemas.ts  ← DELETE (keep validation.ts with Zod)
```

### 4. Log Files (Priority: LOW)
```
app.log  ← DELETE
backend/logs/  ← DELETE (if backend folder exists)
```

---

## 📝 Files to Update (Before Removing Packages)

1. **frontend/src/hooks/useApiQuery.ts**
   - Change: `import { useQuery } from 'react-query'`
   - To: `import { useQuery } from '@tanstack/react-query'`

2. **frontend/src/utils/queryClient.ts**
   - Change: `import { QueryClient } from 'react-query'`
   - To: `import { QueryClient } from '@tanstack/react-query'`

3. **frontend/src/hooks/useForm.ts**
   - Change: `import * as yup from 'yup'`
   - To: `import { z } from 'zod'`
   - Migrate Yup schemas to Zod schemas

4. **frontend/src/components/Form.tsx**
   - Remove: `import { DocumentComponent } from '../utils/documentation';`
   - Remove: `import { usePerformanceMonitoring, useCodeQualityMonitoring } from '../utils/codeQuality';`
   - Remove: `@DocumentComponent({...})` decorator
   - Remove: `usePerformanceMonitoring('Form');` and `useCodeQualityMonitoring(...)` calls

---

## 🗑️ NPM Packages to Remove

```bash
cd frontend
npm uninstall react-query yup @types/yup
```

---

## ✅ Quick Commands

```bash
# Remove backend
rm -rf backend/

# Remove duplicate components
rm frontend/src/components/Dashboard.tsx
rm frontend/src/components/Profile.tsx

# Remove unused utilities
rm frontend/src/utils/documentation.ts
rm frontend/src/utils/codeQuality.ts
rm frontend/src/utils/validationSchemas.ts

# Remove log files
rm app.log

# Remove packages
cd frontend
npm uninstall react-query yup @types/yup
```

---

**Total**: ~15 files + 1 directory
**Time**: ~30 minutes
**Risk**: Low (all unused/duplicates)

