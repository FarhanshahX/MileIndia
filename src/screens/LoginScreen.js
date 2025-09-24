// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   Alert,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

// export default function LoginScreen({ onLogin, setScreen }) {
//   const [employeeId, setEmployeeId] = useState("");
//   const [password, setPassword] = useState("");
//   const [truckNumber, setTruckNumber] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleLogin = async () => {
//     if (!employeeId.trim() || !password.trim() || !truckNumber.trim()) {
//       Alert.alert("Validation Error", "Please fill all fields");
//       return;
//     }

//     setIsLoading(true);

//     // Simulate API call
//     setTimeout(() => {
//       onLogin({
//         employeeId: employeeId.trim(),
//         truckNumber: truckNumber.trim().toUpperCase(),
//       });
//       setScreen("dashboard");
//       setIsLoading(false);
//     }, 1000);
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === "ios" ? "padding" : "height"}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scrollContainer}
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.loginHeader}>
//           <FontAwesome5 name="truck" size={60} color="#2E7D8F" />
//           <Text style={styles.appTitle}>TrackHaul</Text>
//           <Text style={styles.subtitle}>Department of Posts - RTN</Text>
//           <Text style={styles.version}>Version 1.0</Text>
//         </View>

//         <View style={styles.loginForm}>
//           <Text style={styles.formTitle}>Driver Login</Text>

//           <View style={styles.inputContainer}>
//             <Ionicons
//               name="person"
//               size={20}
//               color="#666"
//               style={styles.inputIcon}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Employee ID"
//               value={employeeId}
//               onChangeText={setEmployeeId}
//               autoCapitalize="none"
//               autoCorrect={false}
//               returnKeyType="next"
//             />
//           </View>

//           <View style={styles.inputContainer}>
//             <Ionicons
//               name="lock-closed"
//               size={20}
//               color="#666"
//               style={styles.inputIcon}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Password"
//               secureTextEntry
//               value={password}
//               onChangeText={setPassword}
//               returnKeyType="next"
//             />
//           </View>

//           <View style={styles.inputContainer}>
//             <FontAwesome5
//               name="truck"
//               size={18}
//               color="#666"
//               style={styles.inputIcon}
//             />
//             <TextInput
//               style={styles.input}
//               placeholder="Truck Number (e.g., MH12AB1234)"
//               value={truckNumber}
//               onChangeText={setTruckNumber}
//               autoCapitalize="characters"
//               returnKeyType="done"
//               onSubmitEditing={handleLogin}
//             />
//           </View>

//           <TouchableOpacity
//             style={[
//               styles.loginButton,
//               isLoading && styles.loginButtonDisabled,
//             ]}
//             onPress={handleLogin}
//             disabled={isLoading}
//           >
//             <Text style={styles.loginButtonText}>
//               {isLoading ? "LOGGING IN..." : "LOGIN"}
//             </Text>
//           </TouchableOpacity>

//           <View style={styles.helpSection}>
//             <Text style={styles.helpText}>Need help?</Text>
//             <TouchableOpacity>
//               <Text style={styles.helpLink}>Contact IT Support</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#FFFFFF",
//   },
//   scrollContainer: {
//     flexGrow: 1,
//     justifyContent: "center",
//     paddingHorizontal: 30,
//     paddingVertical: 40,
//   },
//   loginHeader: {
//     alignItems: "center",
//     marginBottom: 50,
//   },
//   appTitle: {
//     fontSize: 32,
//     fontWeight: "bold",
//     color: "#2E7D8F",
//     marginTop: 20,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: "#7F8C8D",
//     marginTop: 5,
//   },
//   version: {
//     fontSize: 12,
//     color: "#BDC3C7",
//     marginTop: 5,
//   },
//   loginForm: {
//     width: "100%",
//   },
//   formTitle: {
//     fontSize: 24,
//     fontWeight: "600",
//     color: "#2C3E50",
//     marginBottom: 30,
//     textAlign: "center",
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F8F9FA",
//     borderRadius: 12,
//     marginBottom: 20,
//     paddingHorizontal: 15,
//     height: 55,
//     borderWidth: 1,
//     borderColor: "#E9ECEF",
//   },
//   inputIcon: {
//     marginRight: 12,
//   },
//   input: {
//     flex: 1,
//     fontSize: 16,
//     color: "#2C3E50",
//   },
//   loginButton: {
//     backgroundColor: "#2E7D8F",
//     borderRadius: 12,
//     height: 55,
//     justifyContent: "center",
//     alignItems: "center",
//     marginTop: 20,
//     shadowColor: "#2E7D8F",
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.3,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   loginButtonDisabled: {
//     opacity: 0.7,
//   },
//   loginButtonText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "bold",
//     letterSpacing: 1,
//   },
//   helpSection: {
//     alignItems: "center",
//     marginTop: 30,
//   },
//   helpText: {
//     fontSize: 14,
//     color: "#7F8C8D",
//     marginBottom: 5,
//   },
//   helpLink: {
//     fontSize: 14,
//     color: "#2E7D8F",
//     fontWeight: "600",
//   },
// });

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import AuthService from "../services/authService";

export default function LoginScreen({ onLogin, setScreen }) {
  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [truckNumber, setTruckNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!employeeId.trim() || !password.trim() || !truckNumber.trim()) {
      Alert.alert("Validation Error", "Please fill all fields");
      return;
    }

    setIsLoading(true);

    try {
      const result = await AuthService.loginDriver(
        employeeId,
        password,
        truckNumber
      );

      // Store user data and navigate to dashboard
      onLogin({
        uid: result.user.uid,
        employeeId: result.driverData.employeeId,
        truckNumber: result.driverData.truckNumber,
        fullName: result.driverData.fullName,
        email: result.driverData.email,
        phoneNumber: result.driverData.phoneNumber,
        department: result.driverData.department,
        ...result.driverData,
      });

      setScreen("dashboard");
    } catch (error) {
      let errorMessage = "Login failed. Please check your credentials.";

      if (error.code === "auth/user-not-found") {
        errorMessage = "Employee ID not found. Please register first.";
      } else if (error.code === "auth/wrong-password") {
        errorMessage = "Incorrect password. Please try again.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email format.";
      } else if (error.code === "auth/user-disabled") {
        errorMessage = "Account has been disabled. Contact administrator.";
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert("Login Error", errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      "Forgot Password",
      "Please contact your administrator or IT support for password reset assistance.",
      [
        { text: "OK" },
        { text: "Call Support", onPress: () => console.log("Call support") },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.loginHeader}>
          <FontAwesome5 name="truck" size={60} color="#2E7D8F" />
          <Text style={styles.appTitle}>TrackHaul</Text>
          <Text style={styles.subtitle}>Department of Posts - RTN</Text>
          <Text style={styles.version}>Version 1.0</Text>
        </View>

        <View style={styles.loginForm}>
          <Text style={styles.formTitle}>Driver Login</Text>

          <View style={styles.inputContainer}>
            <Ionicons
              name="person"
              size={20}
              color="#666"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Employee ID"
              value={employeeId}
              onChangeText={setEmployeeId}
              autoCapitalize="characters"
              autoCorrect={false}
              returnKeyType="next"
            />
          </View>

          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed"
              size={20}
              color="#666"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
              returnKeyType="next"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#666"
              />
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <FontAwesome5
              name="truck"
              size={18}
              color="#666"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              placeholder="Truck Number (e.g., MH12AB1234)"
              value={truckNumber}
              onChangeText={setTruckNumber}
              autoCapitalize="characters"
              returnKeyType="done"
              onSubmitEditing={handleLogin}
            />
          </View>

          <TouchableOpacity
            style={[
              styles.loginButton,
              isLoading && styles.loginButtonDisabled,
            ]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.loginButtonText}>LOGIN</Text>
            )}
          </TouchableOpacity>

          {/* Forgot Password */}
          <TouchableOpacity
            style={styles.forgotPassword}
            onPress={handleForgotPassword}
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          {/* Registration Section */}
          <View style={styles.registerSection}>
            <Text style={styles.registerText}>New driver?</Text>
            <TouchableOpacity onPress={() => setScreen("register")}>
              <Text style={styles.registerLink}>Register Here</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.helpSection}>
            <Text style={styles.helpText}>Need help?</Text>
            <TouchableOpacity>
              <Text style={styles.helpLink}>Contact IT Support</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 40,
  },
  loginHeader: {
    alignItems: "center",
    marginBottom: 50,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2E7D8F",
    marginTop: 20,
  },
  subtitle: {
    fontSize: 16,
    color: "#7F8C8D",
    marginTop: 5,
  },
  version: {
    fontSize: 12,
    color: "#BDC3C7",
    marginTop: 5,
  },
  loginForm: {
    width: "100%",
  },
  formTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 30,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 15,
    height: 55,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#2C3E50",
  },
  eyeIcon: {
    padding: 5,
  },
  loginButton: {
    backgroundColor: "#2E7D8F",
    borderRadius: 12,
    height: 55,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#2E7D8F",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  forgotPassword: {
    alignItems: "center",
    marginTop: 15,
  },
  forgotPasswordText: {
    fontSize: 14,
    color: "#2E7D8F",
    fontWeight: "500",
  },
  registerSection: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#E9ECEF",
    gap: 5,
  },
  registerText: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  registerLink: {
    fontSize: 14,
    color: "#2E7D8F",
    fontWeight: "600",
  },
  helpSection: {
    alignItems: "center",
    marginTop: 20,
  },
  helpText: {
    fontSize: 14,
    color: "#7F8C8D",
    marginBottom: 5,
  },
  helpLink: {
    fontSize: 14,
    color: "#2E7D8F",
    fontWeight: "600",
  },
});
