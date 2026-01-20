import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  TouchableOpacity,
  SectionList,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import { COLORS, STATUS_COLORS } from '../utils/colors';

/**
 * TaskListScreen
 * Menampilkan daftar task sesuai dengan peran user
 */
const TaskListScreen = ({ navigation }) => {
  const { state: authState } = useAuth();
  const { getTasks, getTasksByUser, getTasksForApproval } = useTask();
  const [filterStatus, setFilterStatus] = useState('All');

  const user = authState.user;

  // Get tasks berdasarkan role
  const allTasks = useMemo(() => {
    if (user?.role === 'Staff') {
      return getTasksByUser(user.id);
    } else if (user?.role === 'Manager') {
      return getTasks();
    } else if (user?.role === 'Admin') {
      return getTasks();
    }
    return [];
  }, [user, getTasks, getTasksByUser]);

  // Filter tasks
  const filteredTasks = useMemo(() => {
    if (filterStatus === 'All') {
      return allTasks;
    }
    return allTasks.filter(task => task.status === filterStatus);
  }, [allTasks, filterStatus]);

  // Group tasks by status untuk Manager approval view
  const tasksByStatus = useMemo(() => {
    const grouped = {};
    filteredTasks.forEach(task => {
      if (!grouped[task.status]) {
        grouped[task.status] = [];
      }
      grouped[task.status].push(task);
    });
    return grouped;
  }, [filteredTasks]);

  // Section list data
  const sectionData = useMemo(() => {
    return Object.entries(tasksByStatus).map(([status, tasks]) => ({
      title: status,
      data: tasks,
      color: STATUS_COLORS[status],
    }));
  }, [tasksByStatus]);

  const handleTaskPress = (task) => {
    navigation.navigate('TaskDetail', { taskId: task.id });
  };

  const statusOptions = ['All', 'Pending', 'In Progress', 'Done'];
  if (user?.role === 'Manager') {
    statusOptions.push('For Approval');
  }

  const renderTaskCard = ({ item }) => (
    <TaskCard
      task={item}
      onPress={() => handleTaskPress(item)}
    />
  );

  const renderSectionHeader = ({ section }) => (
    <View style={[styles.sectionHeader, { borderLeftColor: section.color }]}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      <Text style={styles.sectionCount}>{section.data.length}</Text>
    </View>
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>📋</Text>
      <Text style={styles.emptyTitle}>Belum ada tugas</Text>
      <Text style={styles.emptyText}>
        Belum ada tugas dengan filter {filterStatus}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Daftar Tugas</Text>
          <Text style={styles.headerSubtitle}>Total: {allTasks.length} tugas</Text>
        </View>
        {user?.role === 'Manager' && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('CreateTask')}
          >
            <Text style={styles.addButtonText}>➕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Status */}
      <View style={styles.filterContainer}>
        <FlatList
          data={statusOptions}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterButton,
                filterStatus === item && styles.filterButtonActive,
              ]}
              onPress={() => setFilterStatus(item)}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  filterStatus === item && styles.filterButtonTextActive,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContent}
        />
      </View>

      {/* Task List */}
      {filteredTasks.length > 0 ? (
        <SectionList
          sections={sectionData}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderTaskCard}
          renderSectionHeader={renderSectionHeader}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        renderEmptyList()
      )}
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
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    fontSize: 20,
  },
  filterContainer: {
    backgroundColor: COLORS.white,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  filterContent: {
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: COLORS.lightGray,
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
  },
  filterButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  filterButtonTextActive: {
    color: COLORS.white,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
    marginVertical: 8,
    borderLeftWidth: 3,
    paddingLeft: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  emptyText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});

export default TaskListScreen;
