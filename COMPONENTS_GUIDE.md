/**
 * COMPONENTS GUIDE
 * Penjelasan untuk setiap reusable component
 */

/**
 * TaskCard.js
 * ===========
 * 
 * Purpose:
 *   - Display task information in a card format
 *   - Used in TaskListScreen untuk list items
 * 
 * Props:
 *   {
 *     task: Task,              // Task object dengan semua properties
 *     onPress: Function        // Callback ketika card di-tap
 *   }
 * 
 * Display Information:
 *   - Task title (max 2 lines)
 *   - Assignee name
 *   - Status badge (dengan color)
 *   - Days until deadline (calculated)
 *   - Deadline date (formatted)
 *   - Priority badge (jika ada)
 *   - Submission status indicator (jika ada)
 * 
 * Styling:
 *   - Left border color sesuai status
 *   - Red border jika overdue
 *   - Shadow untuk depth
 *   - Responsive padding
 * 
 * Features:
 *   - Auto-calculating deadline status (urgent, normal, overdue)
 *   - Color-coded status & priority
 *   - Inactive opacity pada press
 * 
 * Used In:
 *   - TaskListScreen (dalam FlatList)
 */

/**
 * PrimaryButton.js
 * ================
 * 
 * Purpose:
 *   - Reusable button component dengan variants
 *   - Support untuk different styles dan sizes
 * 
 * Props:
 *   {
 *     label: string,               // Button text
 *     onPress: Function,           // On tap callback
 *     loading?: boolean = false,   // Show loading spinner
 *     disabled?: boolean = false,  // Disable button
 *     style?: object,              // Custom style override
 *     variant?: string = 'primary',// 'primary'|'secondary'|'danger'|'success'
 *     size?: string = 'medium'     // 'small'|'medium'|'large'
 *   }
 * 
 * Variants:
 *   - primary: Blue background, white text
 *   - secondary: White background, blue border, blue text
 *   - danger: Red background, white text
 *   - success: Green background, white text
 * 
 * Sizes:
 *   - small: Compact button untuk secondary actions
 *   - medium: Standard button size
 *   - large: Full-width atau prominent actions
 * 
 * Features:
 *   - Show ActivityIndicator ketika loading
 *   - Disabled state dengan reduced opacity
 *   - Smooth press animation
 *   - Flexible styling
 * 
 * Used In:
 *   - Semua screens untuk buttons
 *   - LoginScreen, DashboardScreen, TaskDetailScreen, etc
 */

/**
 * StatCard.js
 * ===========
 * 
 * Purpose:
 *   - Display statistic value dengan label
 *   - Used in DashboardScreen untuk stat summary
 * 
 * Props:
 *   {
 *     label: string,               // Stat label
 *     value: number,               // Stat value to display
 *     color?: string = primary,    // Border color
 *     icon?: ReactNode             // Optional icon component
 *   }
 * 
 * Display:
 *   - Large value number (bold, colored)
 *   - Label text (gray, smaller)
 *   - Top border dengan specified color
 *   - Optional icon section
 * 
 * Features:
 *   - Color-coded top border
 *   - Large readable numbers
 *   - Icon support untuk visual interest
 * 
 * Used In:
 *   - DashboardScreen (4-5 cards untuk different stats)
 */

/**
 * TextInputField.js
 * =================
 * 
 * Purpose:
 *   - Reusable text input component dengan consistent styling
 * 
 * Props:
 *   {
 *     placeholder: string,          // Input placeholder text
 *     value: string,                // Input value
 *     onChangeText: Function,       // Text change callback
 *     multiline?: boolean = false,  // Multi-line support
 *     numberOfLines?: number = 1,   // Height untuk multiline
 *     editable?: boolean = true,    // Read-only option
 *     secureTextEntry?: boolean,    // Password masking
 *     keyboardType?: string,        // Keyboard type
 *     style?: object                // Custom style override
 *   }
 * 
 * Features:
 *   - Consistent border & padding
 *   - Placeholder text color
 *   - Support untuk password input
 *   - Support untuk textarea (multiline)
 *   - Read-only state dengan gray background
 *   - Different keyboard types
 *   - Disabled state styling
 * 
 * Used In:
 *   - LoginScreen (email, password)
 *   - TaskDetailScreen (submission form)
 *   - CreateTaskScreen (title, description, deadline)
 */

/**
 * CommentSection.js
 * =================
 * 
 * Purpose:
 *   - Display list of comments pada task
 *   - Used in TaskDetailScreen
 * 
 * Props:
 *   {
 *     comments?: Array = [],       // Array of comment objects
 *     currentUser?: string         // Current user name
 *   }
 * 
 * Comment Object Format:
 *   {
 *     id: number,
 *     author: string,
 *     text: string,
 *     date: string (YYYY-MM-DD)
 *   }
 * 
 * Display:
 *   - Author name (bold)
 *   - Comment date
 *   - Comment text (formatted)
 *   - Gray background card
 *   - Empty state jika no comments
 * 
 * Features:
 *   - FlatList untuk scrollable comments
 *   - Date formatting
 *   - Empty state handling
 * 
 * Used In:
 *   - TaskDetailScreen (comments section)
 */

/**
 * COMPONENT COMPOSITION PATTERN
 * =============================
 * 
 * All components follow pattern:
 * 1. Functional component dengan destructured props
 * 2. JSX return dengan StyleSheet styling
 * 3. Inline comments untuk clarity
 * 4. Props documentation di atas component
 * 5. No external styling libraries (native StyleSheet only)
 * 
 * Benefits:
 * - Easy to reuse
 * - Consistent styling
 * - Performance optimized
 * - Easy to maintain
 * - Professional structure
 */

/**
 * USAGE EXAMPLES
 * ==============
 * 
 * TaskCard:
 *   <TaskCard task={task} onPress={() => handlePress(task)} />
 * 
 * PrimaryButton:
 *   <PrimaryButton 
 *     label="Submit" 
 *     variant="success"
 *     onPress={handleSubmit}
 *     loading={isLoading}
 *   />
 * 
 * StatCard:
 *   <StatCard label="Total Tasks" value={12} color={COLORS.primary} />
 * 
 * TextInputField:
 *   <TextInputField
 *     placeholder="Enter task title"
 *     value={title}
 *     onChangeText={setTitle}
 *   />
 * 
 * CommentSection:
 *   <CommentSection comments={task.comments} currentUser={user.name} />
 */
