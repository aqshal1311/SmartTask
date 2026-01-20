/**
 * SCREENS INDEX
 * Penjelasan untuk setiap screen di aplikasi Smart Task Management
 */

/**
 * LoginScreen.js
 * ===============
 * 
 * Purpose: 
 *   - Handle user authentication
 *   - Simulasi login dengan dummy data
 *   - Display demo credentials untuk testing
 * 
 * Features:
 *   - Email & password input dengan validation
 *   - Demo buttons untuk auto-fill credentials
 *   - Informasi pengguna demo
 *   - Feature highlights
 * 
 * Props: None
 * 
 * Navigation:
 *   - On success login → Dashboard
 *   - On error → Show alert
 * 
 * State Management:
 *   - Uses AuthContext.signIn()
 */

/**
 * DashboardScreen.js
 * ===================
 * 
 * Purpose:
 *   - Display user welcome & summary statistics
 *   - Show role-based information
 *   - Provide quick navigation to main features
 * 
 * Features:
 *   - User greeting dengan role badge
 *   - 4-5 stat cards (total, pending, in progress, done)
 *   - Task statistics yang berubah sesuai role
 *   - Quick action buttons
 *   - Role-specific info section
 *   - Logout button
 * 
 * Props:
 *   - navigation: React Navigation object
 * 
 * Navigation:
 *   - "TaskList" → Go to task list
 *   - "CreateTask" → Go to create task (Manager only)
 *   - signOut() → Back to Login
 * 
 * State Management:
 *   - Uses AuthContext untuk user info
 *   - Uses TaskContext untuk statistics
 */

/**
 * TaskListScreen.js
 * =================
 * 
 * Purpose:
 *   - Display list of tasks
 *   - Filter tasks by status
 *   - Navigate to task details
 * 
 * Features:
 *   - Task list dengan section grouping
 *   - Filter buttons (All, Pending, In Progress, Done)
 *   - Task cards dengan relevant info
 *   - Add task button (Manager only)
 *   - Count badges per status
 *   - Empty state handling
 * 
 * Props:
 *   - navigation: React Navigation object
 * 
 * Navigation:
 *   - TaskCard press → Go to TaskDetail with taskId
 *   - Add button → Go to CreateTask
 * 
 * State Management:
 *   - useState untuk filter status
 *   - useTask untuk get tasks
 *   - useMemo untuk filter & grouping
 */

/**
 * TaskDetailScreen.js
 * ===================
 * 
 * Purpose:
 *   - Display complete task information
 *   - Handle submission workflow (Staff)
 *   - Handle approval workflow (Manager)
 * 
 * Features:
 *   - Full task information display
 *   - Deadline dengan urgent/overdue indicators
 *   - Assignee & creator information
 *   - Description section
 *   - Submission tracking & status
 *   - Comments display
 *   - Action buttons (Role-specific):
 *     * Staff: Start Working, Submit Task
 *     * Manager: Review, Approve, Reject
 *   - Submission form (untuk Staff)
 *   - Approval form (untuk Manager)
 * 
 * Props:
 *   - route.params.taskId: Task ID to display
 *   - navigation: React Navigation object
 * 
 * Navigation:
 *   - Back button → Go back to TaskList
 *   - On submit → Navigate back with success
 *   - On approve/reject → Navigate back
 * 
 * State Management:
 *   - useState untuk form visibility
 *   - useTask untuk task operations
 *   - useAuth untuk user info
 */

/**
 * CreateTaskScreen.js
 * ===================
 * 
 * Purpose:
 *   - Allow Manager to create new tasks
 *   - Form untuk input task details
 *   - Assign task to staff member
 * 
 * Features:
 *   - Title input field
 *   - Description textarea
 *   - Deadline input (YYYY-MM-DD format)
 *   - Priority selector (Low, Medium, High)
 *   - Staff assignee dropdown
 *   - Form validation dengan error messages
 *   - Submit & cancel buttons
 *   - Tips section
 * 
 * Props:
 *   - navigation: React Navigation object
 * 
 * Navigation:
 *   - On submit → Go to TaskDetail (new task)
 *   - Cancel → Go back
 * 
 * State Management:
 *   - useState untuk form data
 *   - useState untuk errors
 *   - useState untuk loading
 *   - useTask untuk createTask
 *   - useAuth untuk current user
 * 
 * Access Control:
 *   - Only accessible by Manager role
 *   - (Bisa di-restrict di navigation level)
 */
