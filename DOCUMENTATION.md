# 🚀 Smart Task & Workflow Management

Aplikasi mobile **profesional dan enterprise-grade** untuk mengelola tugas karyawan, monitoring progres kerja, dan proses approval atasan. Dibangun dengan React Native + Expo untuk deployment yang cepat dan mudah.

## 📋 Daftar Fitur

✅ **Authentication & Authorization**
- Login dengan email & password
- Role-based access (Admin, Manager, Staff)
- Dummy auth untuk testing
- Session management dengan Context API

✅ **Dashboard Ringkasan**
- Total tugas
- Tugas pending, in progress, dan selesai
- Statistik real-time per role
- Quick actions untuk navigation

✅ **Manajemen Tugas**
- Lihat daftar tugas (filter by status)
- Detail tugas lengkap
- Create task (Manager only)
- Update status tugas
- Assign ke staff member

✅ **Workflow Submission & Approval**
- Staff submit hasil kerja
- Manager approve/reject submission
- Feedback & rejection reason
- Automatic status updates

✅ **UI/UX Professional**
- Clean & minimal design
- Color palette corporate (biru/abu/putih)
- Responsive layout
- Status & priority indicators
- Deadline alerts (urgent/overdue)

## 🛠️ Teknologi

- **Framework**: React Native
- **Build Tool**: Expo
- **Language**: JavaScript (Functional Components)
- **State Management**: React Hooks + Context API
- **Navigation**: React Navigation (Stack Navigator)
- **Styling**: StyleSheet (native, no UI library)

## 📁 Struktur Project

```
smart-task-app/
├── src/
│   ├── navigation/
│   │   └── AppNavigator.js          # Route configuration
│   │
│   ├── screens/
│   │   ├── LoginScreen.js           # Login dengan demo credentials
│   │   ├── DashboardScreen.js       # Dashboard ringkasan
│   │   ├── TaskListScreen.js        # Daftar tugas
│   │   ├── TaskDetailScreen.js      # Detail tugas + submit/approve
│   │   └── CreateTaskScreen.js      # Buat task baru
│   │
│   ├── components/
│   │   ├── TaskCard.js              # Card komponen untuk task list
│   │   ├── PrimaryButton.js         # Button reusable
│   │   ├── StatCard.js              # Card statistik
│   │   ├── TextInputField.js        # Input field reusable
│   │   └── CommentSection.js        # Display komentar
│   │
│   ├── context/
│   │   ├── AuthContext.js           # Auth state + logic
│   │   └── TaskContext.js           # Task state + CRUD operations
│   │
│   ├── services/
│   │   └── api.js                   # API endpoints (placeholder)
│   │
│   └── utils/
│       ├── colors.js                # Warna theme
│       ├── dummyData.js             # Data dummy realistis
│       └── helpers.js               # Helper functions
│
├── App.js                            # Entry point aplikasi
├── package.json
├── app.json                         # Expo configuration
└── README.md
```

## 👤 Peran & Permission

### 👑 Admin
- Kelola semua pengguna sistem
- Lihat & kelola seluruh task
- Akses laporan komprehensif
- *Future: User management screen*

### 👔 Manager
- Buat & assign task ke staff
- Monitor progres tim
- Approve/reject submission
- Lihat statistik team performance

### 👨‍💼 Staff
- Lihat task yang di-assign
- Update status pekerjaan
- Submit hasil kerja
- Terima feedback dari manager

## 🔄 Workflow Aplikasi

```
1. LOGIN
   ↓
2. DASHBOARD
   (Lihat ringkasan tugas sesuai role)
   ↓
3. TASK LIST
   (Filter by status: Pending, In Progress, Done)
   ↓
4. TASK DETAIL
   ├─ Staff: Start Work → In Progress → Submit
   └─ Manager: Review Submission → Approve/Reject
   ↓
5. SUBMISSION
   (Staff submit hasil kerja)
   ↓
6. APPROVAL
   (Manager approve atau reject)
```

## 📱 Demo Credentials

Login dengan akun demo berikut (preloaded di form):

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@company.com | admin123 |
| Manager | manager@company.com | manager123 |
| Staff | staff@company.com | staff123 |

**Catatan**: Demo staff lainnya adalah Siti Nurhaliza (staff2@company.com / staff123)

## 💾 Data Struktur

### Task Object
```javascript
{
  id: 1,
  title: "Buat laporan keuangan",
  description: "Buat laporan keuangan untuk periode Januari 2026...",
  deadline: "2026-02-05",
  assignee: "Ari Wijaya",
  assigneeId: 3,
  status: "In Progress",           // Pending, In Progress, Done
  priority: "High",                // Low, Medium, High
  createdBy: "Budi Santoso",
  createdDate: "2026-01-15",
  submission: {                    // Null jika belum submit
    id: 1,
    submittedDate: "2026-01-19",
    submittedBy: "Ari Wijaya",
    content: "Laporan sudah selesai...",
    status: "Approved",            // Pending, Approved, Rejected
    approvedBy: "Budi Santoso",
    approvedDate: "2026-01-20"
  },
  comments: [
    {
      id: 1,
      author: "Budi Santoso",
      text: "Excellent work!",
      date: "2026-01-20"
    }
  ]
}
```

### User Object
```javascript
{
  id: 1,
  email: "admin@company.com",
  password: "admin123",
  name: "Admin User",
  role: "Admin"                    // Admin, Manager, Staff
}
```

## 🚀 Menjalankan Aplikasi

### Prerequisites
- Node.js & npm installed
- Expo CLI installed (`npm install -g expo-cli`)
- Android emulator atau iOS simulator
- Physical device (untuk test real)

### Setup

1. **Clone atau pergi ke folder project**
   ```bash
   cd c:\Users\user\belajarExpo\smart-task-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start Expo development server**
   ```bash
   npm start
   # Atau
   expo start
   ```

4. **Pilih platform**
   - **Android**: Tekan `a` atau gunakan `npm run android`
   - **iOS**: Tekan `i` atau gunakan `npm run ios`
   - **Web**: Tekan `w` atau gunakan `npm run web`

### Testing Tips

1. **Test sebagai Staff**
   - Login dengan staff@company.com
   - Lihat task yang di-assign
   - Ubah status menjadi "In Progress"
   - Submit hasil kerja dengan keterangan

2. **Test sebagai Manager**
   - Login dengan manager@company.com
   - Buat task baru untuk staff
   - Lihat submission dari staff
   - Approve atau reject submission

3. **Test sebagai Admin**
   - Login dengan admin@company.com
   - Lihat semua task di sistem
   - Monitor performa keseluruhan

## 📊 Screenshot Flow

### 1. Login Screen
- Email & password input
- Demo credentials buttons
- Feature overview

### 2. Dashboard
- Welcome message dengan role
- Statistik tugas (total, pending, in progress, done)
- Quick actions (View Tasks, Create Task)
- Role information

### 3. Task List
- Filter by status (All, Pending, In Progress, Done)
- Task cards dengan assignee, deadline, priority
- Deadline indicators (urgent, overdue)
- Add button (Manager only)

### 4. Task Detail
- Full task information
- Deadline box dengan status
- Assignee & creator info
- Description box
- Submission status (jika ada)
- Comments section
- Action buttons sesuai role

### 5. Create Task
- Judul input
- Deskripsi textarea
- Deadline input (YYYY-MM-DD format)
- Priority selector (Low, Medium, High)
- Staff assignee dropdown
- Submit & cancel buttons

## 🔐 Security Notes

**Current**: Aplikasi ini menggunakan dummy auth untuk demonstration purposes.

**Production**: 
- Integrasikan dengan Laravel backend
- Gunakan JWT untuk authentication
- Store token di secure storage
- Implement refresh token mechanism
- Add SSL pinning untuk network security

## 🔄 API Integration (Future)

Aplikasi siap untuk integrasi dengan Laravel backend. File `src/services/api.js` berisi placeholder untuk:

- `/auth/login` - Login endpoint
- `/tasks` - Get/Create/Update tasks
- `/tasks/:id/submit` - Submit task
- `/tasks/:id/approve` - Approve submission
- `/tasks/:id/reject` - Reject submission
- `/users` - User management
- `/reports` - Performance reports

## 🎨 Customization

### Theme Colors
Edit `src/utils/colors.js`:
```javascript
export const COLORS = {
  primary: '#0066CC',        // Change primary blue
  success: '#28A745',        // Change success green
  danger: '#DC3545',         // Change danger red
  // ... etc
};
```

### Dummy Data
Edit `src/utils/dummyData.js` untuk menambah/mengubah:
- Users
- Tasks dengan data realistis

## 📝 Code Quality

- ✅ Clean code dengan comments
- ✅ Reusable components
- ✅ Context API untuk state management
- ✅ Functional components dengan React Hooks
- ✅ Consistent styling dengan StyleSheet
- ✅ Error handling & validation
- ✅ Loading states & user feedback

## 🐛 Known Issues & Limitations

1. Data tidak persist (hanya dummy data)
2. Tidak ada real-time updates
3. File upload belum implemented
4. Notification system belum implemented
5. Offline mode belum implemented

## 🚀 Future Enhancements

- [ ] Real backend integration (Laravel)
- [ ] Push notifications
- [ ] File attachments & document management
- [ ] Advanced reporting & analytics
- [ ] Team performance dashboard
- [ ] Offline-first capability
- [ ] Advanced filtering & search
- [ ] Bulk operations
- [ ] Activity timeline
- [ ] User avatar & profile

## 📞 Support & Questions

Aplikasi ini adalah prototype untuk Smart Task & Workflow Management system. Semua fitur dirancang untuk skalabilitas dan integrasi dengan backend.

## 📄 License

Proprietary - Smart Task Development Team

---

**Dibuat dengan ❤️ untuk workflow management yang lebih baik!**

Aplikasi ini siap digunakan di dunia kerja dan dapat dikembangkan lebih lanjut sesuai kebutuhan perusahaan.
