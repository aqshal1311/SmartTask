import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppRegistry } from 'react-native';
import { AuthProvider } from './src/context/AuthContext';
import { TaskProvider } from './src/context/TaskContext';
import AppNavigator from './src/navigation/AppNavigator';

/**
 * Smart Task & Workflow Management Application
 * 
 * Aplikasi mobile untuk mengelola tugas karyawan dengan fitur:
 * - Authentication (login sesuai role: Admin, Manager, Staff)
 * - Dashboard ringkasan tugas
 * - Daftar tugas dengan filter by status
 * - Detail tugas dengan submission & approval workflow
 * - Buat tugas baru (Manager only)
 * 
 * Tech Stack:
 * - React Native
 * - Expo
 * - React Navigation (Stack Navigator)
 * - Context API untuk state management
 * - Dummy data untuk testing
 */
function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <AppNavigator />
        <StatusBar barStyle="light-content" />
      </TaskProvider>
    </AuthProvider>
  );
}

AppRegistry.registerComponent('main', () => App);

export default App;
