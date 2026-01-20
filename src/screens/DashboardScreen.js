import React, { useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTask } from '../context/TaskContext';
import StatCard from '../components/StatCard';
import PrimaryButton from '../components/PrimaryButton';
import { COLORS } from '../utils/colors';
import { getTaskStats } from '../utils/dummyData';

/**
 * DashboardScreen
 * Menampilkan ringkasan informasi untuk user yang sudah login
 * Dengan background gradient biru
 */
const DashboardScreen = ({ navigation }) => {
  const { state: authState, signOut } = useAuth();
  const { getTasks, getTasksForApproval, getTasksByUser } = useTask();

  const user = authState.user;

  // Hitung statistik berdasarkan role
  const stats = useMemo(() => {
    let userTasks = [];

    if (user?.role === 'Staff') {
      userTasks = getTasksByUser(user.id);
    } else if (user?.role === 'Manager') {
      userTasks = getTasks();
    } else if (user?.role === 'Admin') {
      userTasks = getTasks();
    }

    return {
      total: userTasks.length,
      pending: userTasks.filter(t => t.status === 'Pending').length,
      inProgress: userTasks.filter(t => t.status === 'In Progress').length,
      done: userTasks.filter(t => t.status === 'Done').length,
      forApproval: user?.role === 'Manager' ? getTasksForApproval().length : 0,
    };
  }, [user, getTasks, getTasksByUser, getTasksForApproval]);

  const handleLogout = () => {
    signOut();
  };

  const getRoleColor = () => {
    switch (user?.role) {
      case 'Admin':
        return COLORS.danger;
      case 'Manager':
        return COLORS.info;
      case 'Staff':
        return COLORS.success;
      default:
        return COLORS.primary;
    }
  };

  const getRoleIcon = () => {
    switch (user?.role) {
      case 'Admin':
        return '👑';
      case 'Manager':
        return '👔';
      case 'Staff':
        return '👨‍💼';
      default:
        return '👤';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.background}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header User */}
          <View style={[styles.headerUser, { borderBottomColor: getRoleColor() }]}>
            <View style={styles.userInfo}>
              <Text style={styles.userGreeting}>Selamat datang 👋</Text>
              <Text style={styles.userName}>{user?.name}</Text>
              <View style={[styles.roleBadge, { backgroundColor: getRoleColor() }]}>
                <Text style={styles.roleIcon}>{getRoleIcon()}</Text>
                <Text style={styles.roleText}>{user?.role}</Text>
              </View>
            </View>
            <PrimaryButton
              label="Logout"
              onPress={handleLogout}
              variant="danger"
              size="small"
            />
          </View>

          <View style={styles.content}>
            {/* Statistics Section */}
            <Text style={styles.sectionTitle}>Ringkasan Tugas</Text>

            <StatCard
              label="Total Tugas"
              value={stats.total}
              color={COLORS.primary}
            />
            <StatCard
              label="Menunggu Dikerjakan"
              value={stats.pending}
              color={COLORS.warning}
            />
            <StatCard
              label="Sedang Dikerjakan"
              value={stats.inProgress}
              color={COLORS.info}
            />
            <StatCard
              label="Selesai"
              value={stats.done}
              color={COLORS.success}
            />

            {user?.role === 'Manager' && (
              <StatCard
                label="Perlu Approval"
                value={stats.forApproval}
                color={COLORS.danger}
              />
            )}

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>Aksi Cepat</Text>

            <View style={styles.actionButtons}>
              <PrimaryButton
                label="📋 Lihat Tugas"
                onPress={() => navigation.navigate('TaskList')}
              />

              {user?.role === 'Manager' && (
                <PrimaryButton
                  label="➕ Buat Tugas"
                  variant="success"
                  onPress={() => navigation.navigate('CreateTask')}
                />
              )}
            </View>

            {/* Role-specific Information */}
            <View style={styles.infoSection}>
              <Text style={styles.sectionTitle}>Informasi Peran</Text>

              {user?.role === 'Admin' && (
                <View style={styles.infoBox}>
                  <Text style={styles.infoBoxTitle}>👑 Administrator</Text>
                  <Text style={styles.infoBoxText}>
                    • Kelola semua pengguna sistem
                  </Text>
                  <Text style={styles.infoBoxText}>
                    • Lihat dan kelola seluruh task
                  </Text>
                  <Text style={styles.infoBoxText}>
                    • Akses laporan komprehensif
                  </Text>
                </View>
              )}

              {user?.role === 'Manager' && (
                <View style={styles.infoBox}>
                  <Text style={styles.infoBoxTitle}>👔 Manager</Text>
                  <Text style={styles.infoBoxText}>
                    • Buat dan assign tugas ke staff
                  </Text>
                  <Text style={styles.infoBoxText}>
                    • Monitor progres pekerjaan tim
                  </Text>
                  <Text style={styles.infoBoxText}>
                    • Approve atau reject hasil kerja
                  </Text>
                </View>
              )}

              {user?.role === 'Staff' && (
                <View style={styles.infoBox}>
                  <Text style={styles.infoBoxTitle}>👨‍💼 Staff / Karyawan</Text>
                  <Text style={styles.infoBoxText}>
                    • Lihat tugas yang di-assign
                  </Text>
                  <Text style={styles.infoBoxText}>
                    • Update status pekerjaan
                  </Text>
                  <Text style={styles.infoBoxText}>
                    • Submit hasil kerja untuk approval
                  </Text>
                </View>
              )}
            </View>

            {/* Footer Note */}
            <View style={styles.noteSection}>
              <Text style={styles.noteTitle}>📌 Catatan</Text>
              <Text style={styles.noteText}>
                Aplikasi ini adalah prototype Smart Task & Workflow Management.
                Data yang ditampilkan adalah dummy data untuk testing. Siap diintegrasikan
                dengan Laravel backend.
              </Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0066CC',
  },
  background: {
    flex: 1,
    backgroundColor: '#0052a3',
  },
  headerUser: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    marginHorizontal: 10,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 12,
  },
  userInfo: {
    flex: 1,
  },
  userGreeting: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  roleBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  roleIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  roleText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.white,
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
    marginBottom: 12,
    marginTop: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  actionButtons: {
    gap: 10,
    marginBottom: 20,
  },
  infoSection: {
    marginTop: 16,
  },
  infoBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  infoBoxTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 10,
  },
  infoBoxText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 6,
  },
  noteSection: {
    backgroundColor: 'rgba(232, 245, 233, 0.96)',
    borderLeftWidth: 4,
    borderLeftColor: COLORS.success,
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  noteTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.success,
    marginBottom: 8,
  },
  noteText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 18,
  },
});

export default DashboardScreen;
