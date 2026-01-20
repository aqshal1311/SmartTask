# ⚡ QUICK START - Smart Task Management App

Panduan cepat untuk menjalankan aplikasi Smart Task & Workflow Management.

## 1️⃣ Prerequisites

Pastikan sudah install:
- ✅ Node.js & npm (https://nodejs.org)
- ✅ Expo CLI: `npm install -g expo-cli`
- ✅ Android Emulator atau iOS Simulator (untuk testing)

## 2️⃣ Setup (First Time Only)

```bash
# Masuk ke folder project
cd c:\Users\user\belajarExpo\smart-task-app

# Install dependencies
npm install

# Clear cache jika diperlukan
npm start -- --clear
```

## 3️⃣ Run Application

### Option A: Development Server
```bash
npm start
```

Kemudian pilih platform:
- Tekan `a` untuk Android emulator
- Tekan `i` untuk iOS simulator
- Tekan `w` untuk Web browser
- Scan QR code dengan Expo Go app (physical device)

### Option B: Langsung ke Platform

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

**Web:**
```bash
npm run web
```

## 4️⃣ Login dengan Dummy Account

Aplikasi akan membuka di Login Screen. Gunakan salah satu akun:

| Peran | Email | Password |
|-------|-------|----------|
| 👑 Admin | admin@company.com | admin123 |
| 👔 Manager | manager@company.com | manager123 |
| 👨‍💼 Staff | staff@company.com | staff123 |

**Pro Tip**: Click button dengan emoji di bawah form untuk auto-fill credentials!

## 5️⃣ Explore Features

### Jika Login sebagai Manager:
1. ✅ Lihat Dashboard dengan statistik
2. ✅ Klik "Lihat Tugas" untuk melihat task list
3. ✅ Click "+ Buat Tugas" untuk membuat task baru
4. ✅ Assign ke Staff dan set deadline
5. ✅ Di Task List, klik task untuk lihat detail
6. ✅ Jika ada submission, approve atau reject

### Jika Login sebagai Staff:
1. ✅ Lihat Dashboard dengan task assignment Anda
2. ✅ Klik "Lihat Tugas" untuk melihat tugas yang di-assign
3. ✅ Klik task → "Mulai Mengerjakan" → ubah ke "In Progress"
4. ✅ Klik "+ Submit Task" dan isi hasil kerja Anda
5. ✅ Submit dan tunggu approval dari Manager

### Jika Login sebagai Admin:
1. ✅ Lihat semua tugas di sistem
2. ✅ Monitor keseluruhan workflow
3. ✅ Future: User management features

## 📁 Project Structure

```
src/
├── screens/          → Login, Dashboard, TaskList, etc
├── components/       → Reusable UI components
├── context/         → Auth & Task state management
├── navigation/      → Route configuration
├── services/        → API placeholders
└── utils/          → Colors, helpers, dummy data
```

## 🎯 Testing Scenarios

### Scenario 1: Create & Submit Task
```
1. Login as Manager (manager@company.com)
2. Dashboard → "Buat Tugas"
3. Isi form:
   - Title: "Buat laporan bulanan"
   - Description: "Laporan keuangan untuk Jan 2026"
   - Deadline: "2026-02-05"
   - Assign to: "Ari Wijaya"
   - Priority: "High"
4. Click "Buat Task"
5. Task berhasil dibuat ✓
```

### Scenario 2: Update & Submit Task
```
1. Login as Staff (staff@company.com)
2. Dashboard → "Lihat Tugas"
3. Pilih task → "Mulai Mengerjakan"
4. Status berubah to "In Progress"
5. Klik "+ Submit Task"
6. Isi submission:
   - "Laporan sudah selesai dan di-review"
7. Click "Kirim"
8. Task submitted for approval ✓
```

### Scenario 3: Approve/Reject Task
```
1. Login as Manager (manager@company.com)
2. Lihat Task yang ada submission
3. Click "Review & Approve/Reject"
4. Option A: Click "✓ Approve" → Approved ✓
5. Option B: Isi rejection reason → Click "✗ Reject" → Rejected ✓
```

## 🔧 Troubleshooting

### Error: "Cannot find module 'react-navigation'"
```bash
npm install
npm start -- --clear
```

### Error: "Expo not found"
```bash
npm install -g expo-cli
expo start
```

### App won't open on device
1. Pastikan device & computer dalam network yang sama
2. Scan QR code dengan Expo Go app
3. Atau gunakan emulator: `npm run android`

### Data tidak berubah setelah action
- Data adalah dummy/mock data (tidak persist)
- Refresh halaman dengan navigate back & forward
- Semua perubahan di-store di React Context saat session

## 📝 Notes

- ✅ Aplikasi menggunakan dummy data untuk testing
- ✅ Tidak ada backend connection saat ini (siap untuk integrasi)
- ✅ Authentication adalah simulasi (untuk development)
- ✅ Data akan reset ketika app ditutup (tidak persist)
- ✅ Semua fitur berfungsi offline tanpa internet

## 🚀 Production Ready Features

- ✅ Role-based access control (RBAC)
- ✅ Professional UI/UX design
- ✅ Complete workflow management
- ✅ Approval system
- ✅ Status tracking
- ✅ Deadline alerts
- ✅ Comment system
- ✅ Responsive layout

## 📞 Next Steps

1. Test semua fitur
2. Explore berbagai role (Admin, Manager, Staff)
3. Check struktur code di `/src` folder
4. Baca DOCUMENTATION.md untuk detail lengkap
5. Siap integrate dengan Laravel backend!

---

**Happy Testing! 🎉**

Aplikasi ini siap digunakan untuk production workflow management dengan minimal setup.
