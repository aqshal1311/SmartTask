import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import PrimaryButton from '../components/PrimaryButton';
import TextInputField from '../components/TextInputField';
import CommentSection from '../components/CommentSection';
import { COLORS, STATUS_COLORS } from '../utils/colors';
import { formatDate, getDeadlineText, getDaysUntilDeadline } from '../utils/helpers';

/**
 * TaskDetailScreen
 * Menampilkan detail task dan memungkinkan interaksi sesuai peran
 */
const TaskDetailScreen = ({ route, navigation }) => {
  const { taskId } = route.params;
  const { state: authState } = useAuth();
  const { getTaskById, updateTaskStatus, submitTask, approveTask, rejectTask } = useTask();

  const user = authState.user;
  const task = getTaskById(taskId);

  const [loading, setLoading] = useState(false);
  const [submissionText, setSubmissionText] = useState('');
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [showApprovalForm, setShowApprovalForm] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');

  if (!task) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Task tidak ditemukan</Text>
        </View>
      </SafeAreaView>
    );
  }

  const statusColor = STATUS_COLORS[task.status];
  const daysLeft = getDaysUntilDeadline(task.deadline);
  const isOverdue = daysLeft < 0;

  // Handle submit task (untuk Staff)
  const handleSubmitTask = () => {
    if (!submissionText.trim()) {
      Alert.alert('Error', 'Mohon isi catatan submission');
      return;
    }

    setLoading(true);
    try {
      submitTask(taskId, {
        submittedDate: new Date().toISOString().split('T')[0],
        submittedBy: user.name,
        content: submissionText,
        attachments: [],
      });
      Alert.alert('Sukses', 'Tugas berhasil di-submit untuk approval');
      setSubmissionText('');
      setShowSubmissionForm(false);
      setTimeout(() => navigation.goBack(), 1500);
    } catch (error) {
      Alert.alert('Error', 'Gagal submit task');
    } finally {
      setLoading(false);
    }
  };

  // Handle approve task (untuk Manager)
  const handleApproveTask = () => {
    setLoading(true);
    try {
      approveTask(taskId, user.name);
      Alert.alert('Sukses', 'Tugas berhasil di-approve');
      setShowApprovalForm(false);
      setTimeout(() => navigation.goBack(), 1500);
    } catch (error) {
      Alert.alert('Error', 'Gagal approve task');
    } finally {
      setLoading(false);
    }
  };

  // Handle reject task (untuk Manager)
  const handleRejectTask = () => {
    if (!rejectionReason.trim()) {
      Alert.alert('Error', 'Mohon isi alasan penolakan');
      return;
    }

    setLoading(true);
    try {
      rejectTask(taskId, rejectionReason);
      Alert.alert('Sukses', 'Tugas berhasil di-reject');
      setRejectionReason('');
      setShowApprovalForm(false);
      setTimeout(() => navigation.goBack(), 1500);
    } catch (error) {
      Alert.alert('Error', 'Gagal reject task');
    } finally {
      setLoading(false);
    }
  };

  const canSubmit = user?.role === 'Staff' && task.status === 'In Progress' && !task.submission;
  const canApprove = user?.role === 'Manager' && task.submission?.status === 'Pending';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Kembali</Text>
          </TouchableOpacity>
          <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
            <Text style={styles.statusText}>{task.status}</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Title & Priority */}
          <Text style={styles.title}>{task.title}</Text>

          <View style={styles.metaContainer}>
            <View style={[
              styles.priorityTag,
              task.priority === 'High' && styles.priorityTagHigh,
              task.priority === 'Medium' && styles.priorityTagMedium,
              task.priority === 'Low' && styles.priorityTagLow,
            ]}>
              <Text style={styles.priorityTagText}>{task.priority}</Text>
            </View>

            {isOverdue && (
              <View style={styles.overdueTag}>
                <Text style={styles.overdueTagText}>⚠️ Overdue</Text>
              </View>
            )}
          </View>

          {/* Deadline Info */}
          <View style={[
            styles.deadlineBox,
            isOverdue && styles.deadlineBoxOverdue,
          ]}>
            <Text style={styles.deadlineLabel}>Deadline</Text>
            <Text style={[
              styles.deadlineValue,
              isOverdue && styles.deadlineValueOverdue,
            ]}>
              {formatDate(task.deadline)}
            </Text>
            <Text style={[
              styles.deadlineTime,
              isOverdue && styles.deadlineTimeOverdue,
            ]}>
              {getDeadlineText(task.deadline)}
            </Text>
          </View>

          {/* Assignee & Creator */}
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Ditugaskan ke</Text>
              <Text style={styles.infoValue}>{task.assignee}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Dibuat oleh</Text>
              <Text style={styles.infoValue}>{task.createdBy}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Tanggal Pembuatan</Text>
              <Text style={styles.infoValue}>{formatDate(task.createdDate)}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Status</Text>
              <View style={[
                styles.statusTag,
                { backgroundColor: statusColor }
              ]}>
                <Text style={styles.statusTagText}>{task.status}</Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Deskripsi</Text>
            <View style={styles.descriptionBox}>
              <Text style={styles.descriptionText}>{task.description}</Text>
            </View>
          </View>

          {/* Submission Info (jika ada) */}
          {task.submission && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Submission</Text>
              <View style={[
                styles.submissionBox,
                task.submission.status === 'Approved' && styles.submissionBoxApproved,
                task.submission.status === 'Rejected' && styles.submissionBoxRejected,
              ]}>
                <View style={styles.submissionHeader}>
                  <Text style={styles.submissionStatus}>{task.submission.status}</Text>
                  <Text style={styles.submissionDate}>
                    {formatDate(task.submission.submittedDate)}
                  </Text>
                </View>
                <Text style={styles.submissionBy}>
                  Disubmit oleh: {task.submission.submittedBy}
                </Text>
                <Text style={styles.submissionContent}>{task.submission.content}</Text>

                {task.submission.status === 'Approved' && task.submission.approvedBy && (
                  <View style={styles.approvalInfo}>
                    <Text style={styles.approvalText}>
                      ✓ Di-approve oleh: {task.submission.approvedBy}
                    </Text>
                    <Text style={styles.approvalDate}>
                      {formatDate(task.submission.approvedDate)}
                    </Text>
                  </View>
                )}

                {task.submission.status === 'Rejected' && task.submission.rejectionReason && (
                  <View style={styles.rejectionInfo}>
                    <Text style={styles.rejectionText}>
                      Alasan penolakan:
                    </Text>
                    <Text style={styles.rejectionReason}>
                      {task.submission.rejectionReason}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* Comments Section */}
          {task.comments && task.comments.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Komentar</Text>
              <CommentSection comments={task.comments} currentUser={user?.name} />
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Aksi</Text>

            {/* Staff Actions */}
            {user?.role === 'Staff' && !canSubmit && task.status === 'Pending' && (
              <PrimaryButton
                label="Mulai Mengerjakan"
                onPress={() => {
                  updateTaskStatus(taskId, 'In Progress');
                  Alert.alert('Sukses', 'Status task diubah menjadi In Progress');
                  setTimeout(() => navigation.goBack(), 1500);
                }}
              />
            )}

            {canSubmit && (
              <>
                <PrimaryButton
                  label="Submit Task"
                  variant="success"
                  onPress={() => setShowSubmissionForm(!showSubmissionForm)}
                />
              </>
            )}

            {/* Manager Actions */}
            {user?.role === 'Manager' && canApprove && (
              <>
                <PrimaryButton
                  label="Review & Approve/Reject"
                  variant="warning"
                  onPress={() => setShowApprovalForm(!showApprovalForm)}
                />
              </>
            )}
          </View>

          {/* Submission Form */}
          {showSubmissionForm && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Submit Hasil Kerja</Text>
              <TextInputField
                placeholder="Tuliskan ringkasan hasil kerja dan keterangan tambahan..."
                value={submissionText}
                onChangeText={setSubmissionText}
                multiline
                numberOfLines={5}
              />
              <View style={styles.formButtons}>
                <PrimaryButton
                  label="Kirim"
                  variant="success"
                  onPress={handleSubmitTask}
                  loading={loading}
                  disabled={loading}
                  style={{ flex: 1, marginRight: 8 }}
                />
                <PrimaryButton
                  label="Batal"
                  variant="secondary"
                  onPress={() => setShowSubmissionForm(false)}
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          )}

          {/* Approval Form */}
          {showApprovalForm && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Proses Approval</Text>

              <View style={styles.infoBox}>
                <Text style={styles.infoBoxText}>
                  Submission dari: {task.submission?.submittedBy}
                </Text>
                <Text style={styles.infoBoxText}>
                  Isi: {task.submission?.content}
                </Text>
              </View>

              <PrimaryButton
                label="✓ Approve"
                variant="success"
                onPress={handleApproveTask}
                loading={loading}
                disabled={loading}
                style={{ marginBottom: 10 }}
              />

              <TextInputField
                placeholder="Alasan penolakan (jika di-reject)..."
                value={rejectionReason}
                onChangeText={setRejectionReason}
                multiline
                numberOfLines={3}
              />

              <View style={styles.formButtons}>
                <PrimaryButton
                  label="✗ Reject"
                  variant="danger"
                  onPress={handleRejectTask}
                  loading={loading}
                  disabled={loading}
                  style={{ flex: 1, marginRight: 8 }}
                />
                <PrimaryButton
                  label="Batal"
                  variant="secondary"
                  onPress={() => setShowApprovalForm(false)}
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.primary,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: COLORS.danger,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
    lineHeight: 32,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  priorityTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  priorityTagHigh: {
    backgroundColor: '#FFCDD2',
  },
  priorityTagMedium: {
    backgroundColor: '#FFE0B2',
  },
  priorityTagLow: {
    backgroundColor: '#BBDEFB',
  },
  priorityTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  overdueTag: {
    backgroundColor: COLORS.danger,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  overdueTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.white,
  },
  deadlineBox: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  deadlineBoxOverdue: {
    borderLeftColor: COLORS.danger,
    backgroundColor: '#FFF5F5',
  },
  deadlineLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  deadlineValue: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: 4,
  },
  deadlineValueOverdue: {
    color: COLORS.danger,
  },
  deadlineTime: {
    fontSize: 12,
    color: COLORS.warning,
    marginTop: 4,
    fontWeight: '600',
  },
  deadlineTimeOverdue: {
    color: COLORS.danger,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
    gap: 8,
  },
  infoItem: {
    width: '48%',
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
  },
  infoLabel: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '500',
    marginBottom: 6,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  statusTagText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.white,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  descriptionBox: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
  },
  descriptionText: {
    fontSize: 13,
    lineHeight: 20,
    color: COLORS.textPrimary,
  },
  submissionBox: {
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
  },
  submissionBoxApproved: {
    borderLeftColor: COLORS.success,
    backgroundColor: '#F1F8F5',
  },
  submissionBoxRejected: {
    borderLeftColor: COLORS.danger,
    backgroundColor: '#FFF5F5',
  },
  submissionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  submissionStatus: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  submissionDate: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  submissionBy: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  submissionContent: {
    fontSize: 12,
    lineHeight: 18,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  approvalInfo: {
    backgroundColor: COLORS.success,
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
  },
  approvalText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },
  approvalDate: {
    fontSize: 11,
    color: COLORS.white,
    marginTop: 4,
  },
  rejectionInfo: {
    backgroundColor: COLORS.danger,
    padding: 10,
    borderRadius: 6,
    marginTop: 8,
  },
  rejectionText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.white,
  },
  rejectionReason: {
    fontSize: 12,
    color: COLORS.white,
    marginTop: 4,
    lineHeight: 16,
  },
  infoBox: {
    backgroundColor: COLORS.primaryLight,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  infoBoxText: {
    fontSize: 12,
    color: COLORS.textPrimary,
    marginBottom: 6,
    lineHeight: 18,
  },
  formButtons: {
    flexDirection: 'row',
    gap: 8,
  },
});

export default TaskDetailScreen;
