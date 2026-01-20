# 🏗️ Architecture & Technical Design

Dokumentasi lengkap tentang arsitektur aplikasi Smart Task & Workflow Management.

## 📊 System Architecture

```
┌─────────────────────────────────────────────────────┐
│              App Entry Point (App.js)               │
│              + Providers Setup                       │
└──────────────┬──────────────────────────────────────┘
               │
     ┌─────────┴────────────┐
     │                      │
     v                      v
┌──────────────┐     ┌──────────────┐
│ AuthProvider │     │ TaskProvider │
│              │     │              │
│ Auth Context │     │ Task Context │
└──────────────┘     └──────────────┘
     │                      │
     │   ┌──────────────────┘
     │   │
     v   v
┌─────────────────────────────┐
│    AppNavigator             │
│  (Stack Navigation)         │
└─────────────────────────────┘
     │
     ├─→ Login Screen
     ├─→ Dashboard Screen
     ├─→ Task List Screen
     ├─→ Task Detail Screen
     └─→ Create Task Screen
```

## 🔄 Data Flow Architecture

```
User Interaction
      ↓
  Component
      ↓
  Context Reducer
      ↓
  State Update
      ↓
  Component Re-render
      ↓
  UI Update
```

## 📦 Context API Setup

### AuthContext
**Purpose**: Manage user authentication state

**State Properties**:
```javascript
{
  user: {
    id: number,
    email: string,
    name: string,
    role: 'Admin' | 'Manager' | 'Staff'
  } | null,
  isSignout: boolean,
  errorMessage: string | null
}
```

**Actions**:
- `signIn(email, password)` - Login user
- `signOut()` - Logout user
- `signUp(credentials)` - Register (future)

**Reducer Actions**:
- `SIGN_IN` - Set user after successful login
- `SIGN_OUT` - Clear user data
- `SET_ERROR` - Set error message
- `RESTORE_TOKEN` - Restore saved session

### TaskContext
**Purpose**: Manage task data & operations

**State Properties**:
```javascript
{
  tasks: Task[],
  loading: boolean,
  error: string | null
}
```

**Core Operations**:
- `getTasks()` - Get all tasks
- `getTaskById(id)` - Get specific task
- `getTasksByUser(userId)` - Get user's tasks
- `updateTaskStatus(taskId, status)` - Update status
- `createTask(taskData)` - Create new task
- `submitTask(taskId, submission)` - Submit for approval
- `approveTask(taskId, approver)` - Approve submission
- `rejectTask(taskId, reason)` - Reject submission

## 🎨 Component Architecture

### Structural Components
```
App.js (Root)
    ↓
AppNavigator
    ├── Stack.Navigator
    │   ├── LoginScreen
    │   ├── DashboardScreen
    │   ├── TaskListScreen
    │   ├── TaskDetailScreen
    │   └── CreateTaskScreen
    │
    └── Screen Components
        └── Composed from UI Components
```

### Reusable UI Components

#### TaskCard
**Props**:
```javascript
{
  task: Task,          // Task object to display
  onPress: Function    // Callback when card tapped
}
```
**Displays**: Title, assignee, status, deadline, priority

#### PrimaryButton
**Props**:
```javascript
{
  label: string,           // Button text
  onPress: Function,       // On tap callback
  variant: string,         // primary|secondary|danger|success
  size: string,            // small|medium|large
  loading: boolean,        // Show loading indicator
  disabled: boolean        // Disable button
}
```

#### StatCard
**Props**:
```javascript
{
  label: string,           // Stat label
  value: number,           // Stat value
  color: string,           // Border color
  icon: ReactNode          // Optional icon
}
```

#### TextInputField
**Props**:
```javascript
{
  placeholder: string,
  value: string,
  onChangeText: Function,
  multiline: boolean,
  numberOfLines: number,
  secureTextEntry: boolean,
  keyboardType: string
}
```

#### CommentSection
**Props**:
```javascript
{
  comments: Array,         // Comments array
  currentUser: string      // Current user name
}
```

## 🗄️ State Management

### Authentication Flow
```
Login Form Input
        ↓
validateForm()
        ↓
signIn(email, password)
        ↓
DUMMY_USERS lookup
        ↓
Dispatch SIGN_IN
        ↓
Update user state
        ↓
Navigation to Dashboard
```

### Task Management Flow
```
Component triggers action
        ↓
useTask hook
        ↓
Context method call
        ↓
Dispatch reducer action
        ↓
Update task state
        ↓
Component subscribes to update
        ↓
Re-render with new data
```

## 🔐 Data Model

### User Schema
```javascript
{
  id: 1,
  email: 'manager@company.com',
  password: 'manager123',          // ONLY FOR DEMO
  name: 'Budi Santoso',
  role: 'Manager'                  // Admin | Manager | Staff
}
```

### Task Schema
```javascript
{
  id: 1,
  title: string,
  description: string,
  deadline: 'YYYY-MM-DD',
  assignee: string,
  assigneeId: number,
  status: 'Pending' | 'In Progress' | 'Done',
  priority: 'Low' | 'Medium' | 'High',
  createdBy: string,
  createdDate: 'YYYY-MM-DD',
  submission: {
    id: number,
    submittedDate: 'YYYY-MM-DD',
    submittedBy: string,
    content: string,
    status: 'Pending' | 'Approved' | 'Rejected',
    approvedBy?: string,
    approvedDate?: 'YYYY-MM-DD',
    rejectionReason?: string
  } | null,
  comments: [
    {
      id: number,
      author: string,
      text: string,
      date: 'YYYY-MM-DD'
    }
  ],
  attachments: []
}
```

## 🎬 Screen Flow Diagram

```
┌─────────────────┐
│   Login Screen  │
│                 │
│ Email/Password  │
│ Demo Buttons    │
└────────┬────────┘
         │ Login
         ↓
┌─────────────────┐
│ Dashboard       │
│                 │
│ Stats Cards     │ ◄─── Edit from browser
│ Role Info       │
└────────┬────────┘
    │ └─ Logout → Back to Login
    │
    ├─ View Tasks
    │  ↓
    │ ┌─────────────────┐
    │ │ Task List       │
    │ │                 │
    │ │ Filter by       │ ◄─── Edit to trigger multiple scenarios
    │ │ status          │
    │ └────────┬────────┘
    │          │ View Detail
    │          ↓
    │ ┌─────────────────────┐
    │ │ Task Detail         │
    │ │                     │
    │ │ Submit (Staff)      │
    │ │ Approve (Manager)   │ ◄─── Interactive workflow
    │ │ Reject (Manager)    │
    │ └────────┬────────────┘
    │          │
    │          └─ Back to Task List
    │
    └─ Create Task (Manager)
       ↓
       ┌─────────────────┐
       │ Create Task     │
       │                 │
       │ Form with       │ ◄─── New task creation
       │ validation      │
       └─────────────────┘
```

## 🧪 Testing Architecture

### Unit Testing Areas
- Date formatting utilities
- Validation functions
- Color mapping
- Helper functions

### Integration Testing
- Context API with components
- Navigation flow
- Form submissions
- Data updates

### E2E Testing Scenarios
1. **Complete Workflow**: Create → Submit → Approve
2. **Role-based Access**: Different features per role
3. **Status Transitions**: Pending → In Progress → Done
4. **Deadline Handling**: Urgent/Overdue indicators

## 📱 Responsive Design

### Breakpoints (Relative)
- **Mobile**: Default (phones up to 6 inches)
- **Tablet**: Wide screens (future enhancement)

### Layout Strategy
- Flexbox-based layouts
- `flex: 1` for flexible spacing
- FlatList for scrollable content
- Proper SafeAreaView usage

## 🔌 API Integration Points

### Current Status
- Placeholder implementations in `src/services/api.js`
- Mock responses with network delay simulation
- Ready for actual API replacement

### Integration Checklist
```javascript
// In api.js, replace:
export const taskApi = {
  getAllTasks: async (token) => {
    // CURRENT: return dummy response
    
    // FUTURE: Uncomment actual API call
    // const response = await fetch('https://api.company.com/tasks', {
    //   headers: { 'Authorization': `Bearer ${token}` }
    // });
    // return await response.json();
  }
}
```

## 🎯 Performance Considerations

1. **Rendering Optimization**
   - FlatList with proper key extraction
   - ScrollView.showsVerticalScrollIndicator={false}
   - Memoization for expensive computations

2. **State Management**
   - Context doesn't re-render entire tree
   - useCallback for stable function references
   - useMemo for computed values

3. **Memory Management
   - Clean listeners in useEffect
   - Proper unmounting
   - No circular references

## 🔄 Lifecycle Management

### App Lifecycle
```
App Mount
    ↓
AuthProvider loaded
    ↓
TaskProvider loaded
    ↓
AppNavigator renders
    ↓
    ├─ If user null: Show LoginScreen
    └─ If user exists: Show DashboardScreen
```

### Screen Lifecycle
```
Screen Focus
    ↓
useEffect (if any)
    ↓
Fetch data
    ↓
Render
    ↓
Screen Blur/Unmount
    ↓
Cleanup
```

## 📐 Styling Architecture

### Color System
```javascript
// Primary theme
primary: '#0066CC'          // Main blue

// Status colors
success: '#28A745'          // Approved/Done
warning: '#FFC107'          // Pending/Urgent
danger: '#DC3545'           // Rejected/Overdue
info: '#17A2B8'             // In Progress

// Neutral colors
white: '#FFFFFF'
lightGray: '#F5F5F5'        // Backgrounds
mediumGray: '#CCCCCC'       // Borders
darkGray: '#333333'         // Text
```

### Spacing System
- Base unit: 8px
- Padding: 8, 12, 16, 20, 24px
- Margin: 8, 12, 16, 20px
- Border radius: 4, 8, 12px

### Typography
- Heading: 22-32px, fontWeight: '700'
- Body: 13-16px, fontWeight: '500-600'
- Caption: 11-12px, fontWeight: '400-500'

## 🚀 Deployment Architecture

### Expo Build
```bash
expo build:android     # Build APK
expo build:ios         # Build IPA
```

### Distribution
- Play Store (Android)
- App Store (iOS)
- Direct APK distribution
- Web deployment via Expo

---

**Architecture designed for scalability, maintainability, and future backend integration.**
