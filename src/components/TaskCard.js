import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { COLORS, STATUS_COLORS } from '../utils/colors';
import { formatDateShort, getDeadlineStatus, getDeadlineText } from '../utils/helpers';

/**
 * TaskCard Component
 * Menampilkan card untuk setiap task dalam list
 */
const TaskCard = ({ task, onPress }) => {
  const deadlineStatus = getDeadlineStatus(task.deadline);
  const deadlineText = getDeadlineText(task.deadline);
  const statusColor = STATUS_COLORS[task.status] || COLORS.secondary;

  return (
    <TouchableOpacity 
      style={[
        styles.container,
        deadlineStatus === 'overdue' && styles.overdueTask
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>{task.title}</Text>
          <Text style={styles.assignee}>{task.assignee}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{task.status}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.deadlineSection}>
          <Text style={[
            styles.deadlineText,
            deadlineStatus === 'urgent' && styles.deadlineUrgent,
            deadlineStatus === 'overdue' && styles.deadlineOverdue,
          ]}>
            {getDeadlineText(task.deadline)}
          </Text>
          <Text style={styles.deadlineDate}>{formatDateShort(task.deadline)}</Text>
        </View>
        {task.priority && (
          <View style={[
            styles.priorityBadge,
            task.priority === 'High' && styles.priorityHigh,
            task.priority === 'Medium' && styles.priorityMedium,
            task.priority === 'Low' && styles.priorityLow,
          ]}>
            <Text style={styles.priorityText}>{task.priority}</Text>
          </View>
        )}
      </View>

      {task.submission && (
        <View style={styles.submissionIndicator}>
          <Text style={[
            styles.submissionText,
            task.submission.status === 'Approved' && styles.submissionApproved,
            task.submission.status === 'Rejected' && styles.submissionRejected,
          ]}>
            Submission: {task.submission.status}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  overdueTask: {
    borderLeftColor: COLORS.danger,
    backgroundColor: '#FFF5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    lineHeight: 20,
  },
  assignee: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.white,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  deadlineSection: {
    flex: 1,
  },
  deadlineText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  deadlineUrgent: {
    color: COLORS.warning,
    fontWeight: '600',
  },
  deadlineOverdue: {
    color: COLORS.danger,
    fontWeight: '600',
  },
  deadlineDate: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  priorityBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 3,
    marginLeft: 8,
  },
  priorityHigh: {
    backgroundColor: '#FFEBEE',
  },
  priorityMedium: {
    backgroundColor: '#FFF3E0',
  },
  priorityLow: {
    backgroundColor: '#E3F2FD',
  },
  priorityText: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  submissionIndicator: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  submissionText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.warning,
  },
  submissionApproved: {
    color: COLORS.success,
  },
  submissionRejected: {
    color: COLORS.danger,
  },
});

export default TaskCard;
