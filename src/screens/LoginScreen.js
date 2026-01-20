import { useCallback, useState } from "react";
import {
    Alert,
    ImageBackground,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import TextInputField from "../components/TextInputField";
import { useAuth } from "../context/AuthContext";
import { COLORS } from "../utils/colors";
import { validateEmail } from "../utils/helpers";

/**
 * LoginScreen
 * Screen untuk login pengguna
 * Daftar pengguna dummy:
 * - admin@company.com / admin123 (Admin)
 * - manager@company.com / manager123 (Manager)
 * - staff@company.com / staff123 (Staff)
 */
const LoginScreen = () => {
  const [email, setEmail] = useState("admin@company.com");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { signIn, state } = useAuth();

  // Validasi form
  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = "Email wajib diisi";
    } else if (!validateEmail(email)) {
      newErrors.email = "Format email tidak valid";
    }

    if (!password) {
      newErrors.password = "Password wajib diisi";
    } else if (password.length < 6) {
      newErrors.password = "Password minimal 6 karakter";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle login
  const handleLogin = useCallback(async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      const success = await signIn(email, password);
      if (!success) {
        Alert.alert("Login Gagal", "Email atau password salah");
      }
    } catch (error) {
      Alert.alert("Error", "Terjadi kesalahan saat login");
    } finally {
      setLoading(false);
    }
  }, [email, password, signIn]);

  // Demo credentials helper
  const fillDemoCredentials = (role) => {
    const creds = {
      admin: { email: "admin@company.com", password: "admin123" },
      manager: { email: "manager@company.com", password: "manager123" },
      staff: { email: "staff@company.com", password: "staff123" },
    };
    const cred = creds[role];
    setEmail(cred.email);
    setPassword(cred.password);
  };

  return (
    <ImageBackground
      source={require("../../assets/images/ruangKerja.jpg")}
      style={styles.backgroundImage}
      imageStyle={styles.backgroundImageStyle}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.appTitle}>Smart Task</Text>
            <Text style={styles.appSubtitle}>Workflow Management</Text>
            <Text style={styles.tagline}>
              Kelola tugas & monitoring progres kerja
            </Text>
          </View>

          {/* Form */}
          <View style={styles.formContainer}>
            <Text style={styles.sectionTitle}>Login ke Akun</Text>

            <View style={styles.form}>
              <Text style={styles.label}>Email</Text>
              <TextInputField
                placeholder="Masukkan email"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  if (errors.email) {
                    setErrors({ ...errors, email: "" });
                  }
                }}
                keyboardType="email-address"
              />
              {errors.email && (
                <Text style={styles.errorText}>{errors.email}</Text>
              )}

              <Text style={styles.label}>Password</Text>
              <TextInputField
                placeholder="Masukkan password"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (errors.password) {
                    setErrors({ ...errors, password: "" });
                  }
                }}
                secureTextEntry
              />
              {errors.password && (
                <Text style={styles.errorText}>{errors.password}</Text>
              )}

              <PrimaryButton
                label={loading ? "Proses Login..." : "Login"}
                onPress={handleLogin}
                loading={loading}
                disabled={loading}
              />
            </View>

            {/* Demo Section */}
            <View style={styles.demoSection}>
              <Text style={styles.demoTitle}>Demo Credentials</Text>
              <Text style={styles.demoNote}>
                Pilih peran untuk isi credential otomatis:
              </Text>

              <View style={styles.demoButttons}>
                <PrimaryButton
                  label="👤 Admin"
                  variant="secondary"
                  size="small"
                  onPress={() => fillDemoCredentials("admin")}
                />
                <PrimaryButton
                  label="👔 Manager"
                  variant="secondary"
                  size="small"
                  onPress={() => fillDemoCredentials("manager")}
                />
                <PrimaryButton
                  label="👨‍💼 Staff"
                  variant="secondary"
                  size="small"
                  onPress={() => fillDemoCredentials("staff")}
                />
              </View>

              <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Daftar Pengguna Demo:</Text>
                <Text style={styles.infoText}>
                  • admin@company.com / admin123
                </Text>
                <Text style={styles.infoText}>
                  • manager@company.com / manager123
                </Text>
                <Text style={styles.infoText}>
                  • staff@company.com / staff123
                </Text>
              </View>
            </View>

            {/* Features */}
            <View style={styles.featuresSection}>
              <Text style={styles.featuresTitle}>Fitur Aplikasi:</Text>
              <Text style={styles.featureItem}>✓ Kelola tugas karyawan</Text>
              <Text style={styles.featureItem}>
                ✓ Monitoring progres kerja real-time
              </Text>
              <Text style={styles.featureItem}>✓ Proses approval atasan</Text>
              <Text style={styles.featureItem}>
                ✓ Laporan kinerja komprehensif
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  backgroundImageStyle: {
    resizeMode: "cover",
  },
  container: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: COLORS.white,
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 16,
    color: COLORS.primaryLight,
    marginBottom: 10,
  },
  tagline: {
    fontSize: 13,
    color: COLORS.primaryLight,
    fontStyle: "italic",
  },
  formContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 16,
  },
  form: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 12,
    color: COLORS.danger,
    marginTop: -10,
    marginBottom: 12,
    fontWeight: "500",
  },
  demoSection: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  demoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  demoNote: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  demoButttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    gap: 8,
  },
  infoBox: {
    backgroundColor: COLORS.primaryLight,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    borderRadius: 8,
    padding: 12,
  },
  infoTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 11,
    color: COLORS.textPrimary,
    marginBottom: 4,
    fontFamily: "monospace",
  },
  featuresSection: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 16,
  },
  featuresTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  featureItem: {
    fontSize: 13,
    color: COLORS.textPrimary,
    marginBottom: 8,
    lineHeight: 20,
  },
});

export default LoginScreen;
