import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import PrimaryButton from '../components/PrimaryButton';
import TextInputField from '../components/TextInputField';
import { COLORS } from '../utils/colors';
import { DUMMY_USERS } from '../utils/dummyData';

/**
 * CreateTaskScreen
 * Screen untuk membuat task baru (hanya Manager & Admin)
 */
const CreateTaskScreen = ({ navigation }) => {
  const { state: authState } = useAuth();
  const { createTask } = useTask();

  const user = authState.user;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadline: '',
    assigneeId: null,
    priority: 'Medium',
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showAssigneeList, setShowAssigneeList] = useState(false);

  // Get staff users untuk assignee
  const staffUsers = DUMMY_USERS.filter(u => u.role === 'Staff');

  const selectedAssignee = DUMMY_USERS.find(u => u.id === formData.assigneeId);

  // Validasi form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Judul task wajib diisi';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Deskripsi task wajib diisi';
    }

    if (!formData.deadline) {
      newErrors.deadline = 'Deadline wajib diisi (format: YYYY-MM-DD)';
    } else {
      const deadline = new Date(formData.deadline);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (deadline < today) {
        newErrors.deadline = 'Deadline tidak boleh di masa lalu';
      }
    }

    if (!formData.assigneeId) {
      newErrors.assignee = 'Assignee wajib dipilih';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle create task
  const handleCreateTask = () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const newTask = createTask({
        title: formData.title,
        description: formData.description,
        deadline: formData.deadline,
        assignee: selectedAssignee.name,
        assigneeId: formData.assigneeId,
        createdBy: user.name,
        priority: formData.priority,
        attachments: [],
        comments: [],
      });

      Alert.alert('Sukses', 'Task berhasil dibuat', [
        {
          text: 'OK',
          onPress: () => {
            navigation.navigate('TaskDetail', { taskId: newTask.id });
          },
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Gagal membuat task');
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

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
          <Text style={styles.headerTitle}>Buat Task Baru</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
          {/* Form Section */}
          <Text style={styles.sectionTitle}>Informasi Task</Text>

          {/* Title */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Judul Task *</Text>
            <TextInputField
              placeholder="Contoh: Buat laporan bulanan"
              value={formData.title}
              onChangeText={(text) => {
                setFormData({ ...formData, title: text });
                if (errors.title) setErrors({ ...errors, title: '' });
              }}
            />
            {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}
          </View>

          {/* Description */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Deskripsi Task *</Text>
            <TextInputField
              placeholder="Jelaskan detail task yang perlu dikerjakan..."
              value={formData.description}
              onChangeText={(text) => {
                setFormData({ ...formData, description: text });
                if (errors.description) setErrors({ ...errors, description: '' });
              }}
              multiline
              numberOfLines={5}
            />
            {errors.description && <Text style={styles.errorText}>{errors.description}</Text>}
          </View>

          {/* Deadline */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Deadline *</Text>
            <Text style={styles.helperText}>Format: YYYY-MM-DD (Contoh: 2026-02-15)</Text>
            <TextInputField
              placeholder="2026-02-15"
              value={formData.deadline}
              onChangeText={(text) => {
                setFormData({ ...formData, deadline: text });
                if (errors.deadline) setErrors({ ...errors, deadline: '' });
              }}
              keyboardType="default"
            />
            {errors.deadline && <Text style={styles.errorText}>{errors.deadline}</Text>}
          </View>

          {/* Priority */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Prioritas</Text>
            <View style={styles.priorityContainer}>
              {['Low', 'Medium', 'High'].map((priority) => (
                <TouchableOpacity
                  key={priority}
                  style={[
                    styles.priorityButton,
                    formData.priority === priority && styles.priorityButtonActive,
                  ]}
                  onPress={() => setFormData({ ...formData, priority })}
                >
                  <Text
                    style={[
                      styles.priorityButtonText,
                      formData.priority === priority && styles.priorityButtonTextActive,
                    ]}
                  >
                    {priority}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Assignee */}
          <View style={styles.formGroup}>
            <Text style={styles.label}>Assign ke Staff *</Text>
            <TouchableOpacity
              style={styles.assigneeButton}
              onPress={() => setShowAssigneeList(!showAssigneeList)}
            >
              <Text style={styles.assigneeButtonText}>
                {selectedAssignee ? selectedAssignee.name : 'Pilih Staff...'}
              </Text>
              <Text style={styles.assigneeButtonIcon}>▼</Text>
            </TouchableOpacity>

            {showAssigneeList && (
              <View style={styles.assigneeList}>
                {staffUsers.map((staff) => (
                  <TouchableOpacity
                    key={staff.id}
                    style={[
                      styles.assigneeItem,
                      selectedAssignee?.id === staff.id && styles.assigneeItemActive,
                    ]}
                    onPress={() => {
                      setFormData({ ...formData, assigneeId: staff.id });
                      setShowAssigneeList(false);
                      if (errors.assignee) setErrors({ ...errors, assignee: '' });
                    }}
                  >
                    <Text style={[
                      styles.assigneeItemText,
                      selectedAssignee?.id === staff.id && styles.assigneeItemTextActive,
                    ]}>
                      {staff.name}
                    </Text>
                    {selectedAssignee?.id === staff.id && (
                      <Text style={styles.assigneeCheckmark}>✓</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {errors.assignee && <Text style={styles.errorText}>{errors.assignee}</Text>}
          </View>

          {/* Submit Buttons */}
          <View style={styles.buttonContainer}>
            <PrimaryButton
              label="Buat Task"
              onPress={handleCreateTask}
              loading={loading}
              disabled={loading}
              style={{ flex: 1, marginRight: 8 }}
            />
            <PrimaryButton
              label="Batal"
              variant="secondary"
              onPress={() => navigation.goBack()}
              style={{ flex: 1 }}
            />
          </View>

          {/* Tips */}
          <View style={styles.tipsSection}>
            <Text style={styles.tipsTitle}>💡 Tips:</Text>
            <Text style={styles.tipsText}>
              • Buat deskripsi yang detail agar staff memahami task dengan baik
            </Text>
            <Text style={styles.tipsText}>
              • Tetapkan deadline yang realistis sesuai kompleksitas task
            </Text>
            <Text style={styles.tipsText}>
              • Prioritas tinggi untuk task urgent/critical
            </Text>
          </View>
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
  headerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  helperText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    marginBottom: 6,
    fontStyle: 'italic',
  },
  errorText: {
    fontSize: 12,
    color: COLORS.danger,
    marginTop: -10,
    marginBottom: 8,
    fontWeight: '500',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  priorityButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  priorityButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  priorityButtonTextActive: {
    color: COLORS.white,
  },
  assigneeButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  assigneeButtonText: {
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  assigneeButtonIcon: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  assigneeList: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    marginTop: 8,
    overflow: 'hidden',
  },
  assigneeItem: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  assigneeItemActive: {
    backgroundColor: COLORS.primaryLight,
  },
  assigneeItemText: {
    fontSize: 13,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  assigneeItemTextActive: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  assigneeCheckmark: {
    fontSize: 16,
    color: COLORS.primary,
    fontWeight: '700',
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    marginTop: 20,
  },
  tipsSection: {
    backgroundColor: '#FFFDE7',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.warning,
    borderRadius: 8,
    padding: 12,
  },
  tipsTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 6,
  },
});

export default CreateTaskScreen;
