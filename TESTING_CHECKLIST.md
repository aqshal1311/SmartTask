# 🧪 Testing Checklist - Smart Task Management

Complete checklist untuk testing aplikasi secara menyeluruh.

---

## ✅ Setup & Installation

- [ ] npm install berhasil tanpa error
- [ ] Dependencies terinstall dengan benar
- [ ] App.js exists dan valid
- [ ] Expo dapat di-start dengan `npm start`
- [ ] QR code muncul di terminal

---

## 🔐 Authentication & Login

### Login Screen Display
- [ ] Screen menampilkan email dan password input
- [ ] Demo credential buttons visible
- [ ] Buttons: Admin, Manager, Staff
- [ ] Feature list ditampilkan
- [ ] Input fields responsive

### Demo Credentials
- [ ] Admin button → Email filled: admin@company.com
- [ ] Admin button → Password filled: admin123
- [ ] Manager button → Email filled: manager@company.com
- [ ] Manager button → Password filled: manager123
- [ ] Staff button → Email filled: staff@company.com
- [ ] Staff button → Password filled: staff123

### Login Validation
- [ ] Error jika email kosong
- [ ] Error jika password kosong
- [ ] Error jika email format salah
- [ ] Error jika password < 6 karakter
- [ ] Error jika email/password tidak match
- [ ] Success login dengan valid credentials

### Post-Login
- [ ] Navigate to Dashboard setelah login
- [ ] User info tersimpan di context
- [ ] Login button disabled saat loading

---

## 📊 Dashboard Screen

### Display & Layout
- [ ] Dashboard header dengan user welcome
- [ ] User name ditampilkan dengan benar
- [ ] Role badge ditampilkan sesuai role
- [ ] Role badge warna berbeda per role:
  - [ ] Admin → Red/Danger color
  - [ ] Manager → Cyan/Info color
  - [ ] Staff → Green/Success color

### Statistics Cards
- [ ] Total Tasks card ditampilkan
- [ ] Pending Tasks card ditampilkan
- [ ] In Progress Tasks card ditampilkan
- [ ] Done Tasks card ditampilkan
- [ ] Manager: "Tasks for Approval" card ditampilkan
- [ ] Stat values calculated correctly
- [ ] Colors different per card

### Quick Actions
- [ ] "View Tasks" button exists
- [ ] "Create Task" button exists (Manager only)
- [ ] "Create Task" button NOT visible for Staff
- [ ] Buttons navigable

### Role Information
- [ ] Admin info box menampilkan admin features
- [ ] Manager info box menampilkan manager features
- [ ] Staff info box menampilkan staff features
- [ ] Info boxes dengan correct role icon

### Logout
- [ ] Logout button visible
- [ ] Logout button functional
- [ ] Navigate back to Login screen after logout

---

## 📋 Task List Screen

### Screen Display
- [ ] Task list header dengan title
- [ ] Task count displayed
- [ ] Add button visible untuk Manager only
- [ ] Add button NOT visible untuk Staff
- [ ] Filter buttons displayed

### Filter Functionality
- [ ] "All" filter button works
- [ ] "Pending" filter shows only pending tasks
- [ ] "In Progress" filter shows only in progress tasks
- [ ] "Done" filter shows only completed tasks
- [ ] Filter active state highlighted
- [ ] For Approval filter (Manager only)

### Task Cards
- [ ] Task title displayed
- [ ] Assignee name displayed
- [ ] Status badge dengan color
- [ ] Deadline info displayed
- [ ] Days until deadline calculated & shown
- [ ] Priority badge displayed (if exists)
- [ ] Submission status shown (if exists)
- [ ] Cards are clickable
- [ ] Cards navigate to TaskDetail

### Empty States
- [ ] Empty state displayed when no tasks
- [ ] Empty state dengan icon & message
- [ ] Different message per filter

### Grouping
- [ ] Tasks grouped by status
- [ ] Section headers displayed
- [ ] Count badges per section

---

## 🔍 Task Detail Screen

### Header
- [ ] Back button visible & functional
- [ ] Status badge displayed at top
- [ ] Correct status color

### Task Information
- [ ] Title displayed
- [ ] Priority tag displayed
- [ ] Overdue indicator (if applicable)
- [ ] Deadline box dengan date
- [ ] Days left calculated correctly
- [ ] "Urgent" status for < 3 days
- [ ] "Overdue" status for negative days

### Task Details
- [ ] Assignee displayed
- [ ] Creator displayed
- [ ] Created date displayed
- [ ] Current status displayed
- [ ] Description displayed

### Submission Section (if exists)
- [ ] Submission status displayed
- [ ] Submitted date shown
- [ ] Submitted by shown
- [ ] Submission content displayed
- [ ] Approval info shown (if approved):
  - [ ] Approved by name
  - [ ] Approval date
  - [ ] Green color for approved
- [ ] Rejection info shown (if rejected):
  - [ ] Rejection reason
  - [ ] Red color for rejected

### Comments Section
- [ ] Comments displayed if exist
- [ ] Author name shown per comment
- [ ] Comment date shown
- [ ] Comment text displayed
- [ ] Empty state if no comments

### Action Buttons (Staff)
- [ ] "Start Working" button if Pending
- [ ] Status changes to "In Progress" after click
- [ ] "+ Submit Task" button if In Progress
- [ ] Submit form appears when button clicked
- [ ] Can type submission text
- [ ] Can submit form
- [ ] Success alert after submit

### Action Buttons (Manager)
- [ ] "Review & Approve/Reject" button if submission pending
- [ ] Approval form appears
- [ ] Shows submission details in form
- [ ] "✓ Approve" button present
- [ ] "✗ Reject" button present
- [ ] Can enter rejection reason
- [ ] Can approve successfully
- [ ] Can reject with reason

---

## ➕ Create Task Screen

### Screen Display
- [ ] Create Task header
- [ ] Back button visible
- [ ] Form section displayed
- [ ] All input fields present

### Form Fields
- [ ] Title input field
- [ ] Description textarea
- [ ] Deadline input field (format YYYY-MM-DD)
- [ ] Priority selector (Low, Medium, High)
- [ ] Assignee dropdown

### Priority Selection
- [ ] All 3 priority options clickable
- [ ] Selected priority highlighted
- [ ] Default to Medium

### Assignee Selection
- [ ] Dropdown button clickable
- [ ] Staff list opens
- [ ] Can select staff member
- [ ] Selected name displayed in button
- [ ] Checkmark shows selected

### Form Validation
- [ ] Error if title empty
- [ ] Error if description empty
- [ ] Error if deadline empty
- [ ] Error if deadline in past
- [ ] Error if assignee not selected
- [ ] Error messages in red

### Form Submission
- [ ] Submit button present
- [ ] Cancel button present
- [ ] Submit disabled if validation fails
- [ ] Submit success creates new task
- [ ] Navigate to new task detail after create
- [ ] Task appears in task list with Pending status

---

## 👥 Role-Based Access Control

### Admin Testing
- [ ] Admin can login
- [ ] Admin sees all tasks on dashboard
- [ ] Admin sees Admin info on dashboard
- [ ] Admin cannot see "Create Task" (or feature restricted)
- [ ] Admin can view all tasks in list

### Manager Testing
- [ ] Manager can login
- [ ] Manager sees team statistics
- [ ] Manager can create new tasks
- [ ] Manager can view own tasks
- [ ] Manager sees "For Approval" stat
- [ ] Manager can approve/reject submissions
- [ ] Manager can see tasks for approval in list

### Staff Testing
- [ ] Staff can login
- [ ] Staff only sees assigned tasks
- [ ] Staff cannot see other staff tasks
- [ ] Staff cannot see "Create Task" button
- [ ] Staff cannot see Manager-only features
- [ ] Staff can submit tasks
- [ ] Staff cannot approve/reject

---

## 🔄 Workflow Testing

### Complete Submit Workflow
1. [ ] Login as Manager
2. [ ] Create task assigned to staff
3. [ ] Note the task ID
4. [ ] Logout
5. [ ] Login as that Staff
6. [ ] See newly created task
7. [ ] Click "Start Working"
8. [ ] Status changes to "In Progress"
9. [ ] Click "+ Submit Task"
10. [ ] Fill submission form
11. [ ] Click "Kirim"
12. [ ] Success alert appears
13. [ ] Navigate back
14. [ ] Submission status visible

### Complete Approval Workflow
1. [ ] Login as Manager
2. [ ] View task with pending submission
3. [ ] Click "Review & Approve/Reject"
4. [ ] Form opens with submission details
5. [ ] Click "✓ Approve"
6. [ ] Success alert
7. [ ] Submission status: Approved
8. [ ] Manager name shown
9. [ ] Date shown

### Complete Rejection Workflow
1. [ ] Login as Manager
2. [ ] View task with pending submission
3. [ ] Click "Review & Approve/Reject"
4. [ ] Fill rejection reason
5. [ ] Click "✗ Reject"
6. [ ] Success alert
7. [ ] Submission status: Rejected
8. [ ] Rejection reason visible
9. [ ] Task status back to "In Progress"

---

## 🎨 UI/UX Testing

### Layout & Responsiveness
- [ ] All screens fit in viewport (no horizontal scroll)
- [ ] Text readable on all screen sizes
- [ ] Buttons easily tappable (min 44x44 pt)
- [ ] Spacing consistent throughout
- [ ] SafeAreaView respects phone notch

### Colors & Branding
- [ ] Primary blue color (#0066CC) used correctly
- [ ] Status colors consistent:
  - [ ] Pending = Yellow/Warning
  - [ ] In Progress = Cyan/Info
  - [ ] Done = Green/Success
  - [ ] Rejected = Red/Danger
- [ ] Background light gray
- [ ] Text contrast sufficient
- [ ] Icons/emojis display correctly

### User Feedback
- [ ] Loading states visible during actions
- [ ] Error messages clear & helpful
- [ ] Success alerts appear after actions
- [ ] Form validation errors clear
- [ ] Empty states informative

---

## 🐛 Error Handling

### Network Simulation
- [ ] Simulated network delay works
- [ ] Loading spinner appears
- [ ] No crashes during loading

### Form Errors
- [ ] Invalid input shows error message
- [ ] Error message position correct
- [ ] Error message color red
- [ ] Can fix & resubmit

### Data Errors
- [ ] Task not found → Error screen
- [ ] User not found → Logout
- [ ] No crashes on edge cases

---

## 📱 Device Testing

### Screen Sizes
- [ ] Test on small phone (5-5.5")
- [ ] Test on large phone (6-6.5")
- [ ] Test on very large phone (6.7"+)
- [ ] Layout adapts to all sizes

### Orientations
- [ ] Works in portrait mode
- [ ] Landscape orientation (if needed)
- [ ] No layout break on orientation change

### Devices
- [ ] Test on Android device/emulator
- [ ] Test on iOS simulator (if available)
- [ ] Test on physical device via Expo Go

---

## 🔗 Navigation Testing

### Screen Navigation
- [ ] Login → Dashboard
- [ ] Dashboard → Task List
- [ ] Task List → Task Detail
- [ ] Task Detail → Back to Task List
- [ ] Dashboard → Create Task
- [ ] Create Task → Task Detail (new)
- [ ] All screens → Dashboard
- [ ] Dashboard → Logout → Login

### Back Navigation
- [ ] Back button works on all screens
- [ ] Back goes to previous screen
- [ ] Stack properly maintained
- [ ] No duplicate screens in stack

---

## 📊 Data Testing

### Dummy Data
- [ ] 3 users loaded (Admin, Manager, Staff)
- [ ] 5 sample tasks loaded
- [ ] Tasks distributed across statuses
- [ ] Deadlines diverse (past, today, future, far)
- [ ] Some tasks with submissions
- [ ] Some tasks with comments

### Data Display
- [ ] Correct data shown per user
- [ ] Stats calculated correctly
- [ ] Filters work correctly
- [ ] Grouping works correctly
- [ ] Dates formatted correctly

### Data Updates
- [ ] Task status updates immediately
- [ ] Submission status updates immediately
- [ ] New tasks appear in list
- [ ] Statistics update after actions

---

## ✨ Final Check

### Code Quality
- [ ] No console errors/warnings
- [ ] No memory leaks
- [ ] Smooth scrolling
- [ ] No janky animations
- [ ] App doesn't crash

### Performance
- [ ] App starts quickly
- [ ] Screens load fast
- [ ] Smooth navigation transitions
- [ ] Large lists scroll smoothly
- [ ] No lag on interactions

### Professional Look
- [ ] Professional UI throughout
- [ ] Consistent spacing & typography
- [ ] Clear visual hierarchy
- [ ] Polished interactions
- [ ] Enterprise-grade appearance

---

## 🎯 Test Scenarios

### Scenario 1: Complete Task Workflow
- [ ] Manager creates task
- [ ] Staff receives and views task
- [ ] Staff starts working
- [ ] Staff submits results
- [ ] Manager approves
- [ ] Task marked as complete
- [ ] All notifications appear

### Scenario 2: Rejection & Revision
- [ ] Manager creates task
- [ ] Staff submits task
- [ ] Manager reviews & rejects
- [ ] Staff can revise
- [ ] Staff resubmits
- [ ] Manager approves on second try

### Scenario 3: Multiple Roles
- [ ] Switch between Admin, Manager, Staff
- [ ] Each role sees different data
- [ ] Each role can perform allowed actions
- [ ] Unauthorized actions blocked

### Scenario 4: Edge Cases
- [ ] Overdue task handling
- [ ] Empty lists handling
- [ ] No assignees scenario
- [ ] Network delay simulation
- [ ] Form with special characters

---

## 📝 Sign-Off

When all tests pass:

- [ ] Production Ready: YES
- [ ] No Known Issues: YES
- [ ] Documentation Complete: YES
- [ ] Code Quality: APPROVED
- [ ] Performance: ACCEPTABLE

---

**Testing Complete! ✅ Application Ready for Use**

*Date: ___________*
*Tester: _________*
*Status: ✅ APPROVED*
