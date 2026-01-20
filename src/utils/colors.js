// Professional color palette untuk Smart Task & Workflow Management
export const COLORS = {
  // Primary colors
  primary: '#0066CC',      // Professional blue
  primaryLight: '#E6F0FF', // Light blue background
  primaryDark: '#004499',  // Dark blue
  
  // Secondary colors
  secondary: '#666666',    // Gray
  
  // Status colors
  success: '#28A745',      // Green (Done/Approved)
  warning: '#FFC107',      // Yellow (Pending/In Progress)
  danger: '#DC3545',       // Red (Rejected)
  info: '#17A2B8',         // Cyan (Info)
  
  // Neutral colors
  white: '#FFFFFF',
  lightGray: '#F5F5F5',    // Background
  mediumGray: '#CCCCCC',   // Border
  darkGray: '#333333',     // Text
  
  // Text colors
  textPrimary: '#000000',
  textSecondary: '#666666',
  textLight: '#FFFFFF',
  
  // Borders
  border: '#E0E0E0',
  borderLight: '#F0F0F0',
};

export const STATUS_COLORS = {
  'Pending': COLORS.warning,
  'In Progress': COLORS.info,
  'Done': COLORS.success,
  'Rejected': COLORS.danger,
  'Approved': COLORS.success,
};
