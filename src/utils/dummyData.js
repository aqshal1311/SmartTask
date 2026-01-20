// Dummy data untuk aplikasi
export const DUMMY_USERS = [
  {
    id: 1,
    email: 'admin@company.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'Admin',
  },
  {
    id: 2,
    email: 'manager@company.com',
    password: 'manager123',
    name: 'Budi Santoso',
    role: 'Manager',
  },
  {
    id: 3,
    email: 'staff@company.com',
    password: 'staff123',
    name: 'Ari Wijaya',
    role: 'Staff',
  },
  {
    id: 4,
    email: 'staff2@company.com',
    password: 'staff123',
    name: 'Siti Nurhaliza',
    role: 'Staff',
  },
];

export const DUMMY_TASKS = [
  {
    id: 1,
    title: 'Buat laporan keuangan bulanan',
    description: 'Membuat laporan keuangan untuk periode Januari 2026. Sertakan analisis revenue, expense, dan profit margin.',
    deadline: '2026-02-05',
    assignee: 'Ari Wijaya',
    assigneeId: 3,
    status: 'In Progress',
    createdBy: 'Budi Santoso',
    createdDate: '2026-01-15',
    priority: 'High',
    attachments: [],
    comments: [],
    submission: null,
  },
  {
    id: 2,
    title: 'Update dokumentasi API',
    description: 'Perbarui dokumentasi API untuk endpoint baru. Termasuk request/response examples dan error handling.',
    deadline: '2026-02-10',
    assignee: 'Siti Nurhaliza',
    assigneeId: 4,
    status: 'Pending',
    createdBy: 'Budi Santoso',
    createdDate: '2026-01-18',
    priority: 'Medium',
    attachments: [],
    comments: [],
    submission: null,
  },
  {
    id: 3,
    title: 'Review kode modul authentication',
    description: 'Lakukan code review pada modul authentication. Pastikan mengikuti best practice security dan error handling.',
    deadline: '2026-02-03',
    assignee: 'Ari Wijaya',
    assigneeId: 3,
    status: 'Done',
    createdBy: 'Budi Santoso',
    createdDate: '2026-01-10',
    priority: 'High',
    attachments: [],
    comments: [
      {
        id: 1,
        author: 'Budi Santoso',
        text: 'Excellent review, especially on the JWT implementation',
        date: '2026-01-20',
      }
    ],
    submission: {
      id: 1,
      submittedDate: '2026-01-19',
      submittedBy: 'Ari Wijaya',
      content: 'Review selesai. Dokumentasi sudah di-update dan dijelaskan potential security risks.',
      attachments: ['review_notes.pdf'],
      status: 'Approved',
      approvedBy: 'Budi Santoso',
      approvedDate: '2026-01-20',
    },
  },
  {
    id: 4,
    title: 'Setup CI/CD pipeline untuk staging',
    description: 'Implementasi CI/CD pipeline menggunakan GitHub Actions untuk automated testing dan deployment ke staging environment.',
    deadline: '2026-02-15',
    assignee: 'Siti Nurhaliza',
    assigneeId: 4,
    status: 'Pending',
    createdBy: 'Budi Santoso',
    createdDate: '2026-01-19',
    priority: 'High',
    attachments: [],
    comments: [],
    submission: null,
  },
  {
    id: 5,
    title: 'Presentasi roadmap Q1 2026',
    description: 'Siapkan presentasi roadmap produk untuk Q1 2026. Termasuk feature breakdown, timeline, dan resource requirements.',
    deadline: '2026-02-01',
    assignee: 'Budi Santoso',
    assigneeId: 2,
    status: 'In Progress',
    createdBy: 'Admin User',
    createdDate: '2026-01-16',
    priority: 'High',
    attachments: ['roadmap_draft.pptx'],
    comments: [],
    submission: null,
  },
];

export const getTaskStats = (userId = null, userRole = null) => {
  let tasks = DUMMY_TASKS;
  
  // Filter berdasarkan user jika role adalah Staff
  if (userRole === 'Staff' && userId) {
    tasks = tasks.filter(t => t.assigneeId === userId);
  }
  
  return {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'Pending').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    done: tasks.filter(t => t.status === 'Done').length,
  };
};
