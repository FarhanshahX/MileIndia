import React, { useState, useEffect } from "react";
import { SafeAreaView, StyleSheet, Alert } from "react-native";

// Import all screens
import LoginScreen from "./src/screens/LoginScreen";
import RegistrationScreen from "./src/screens/RegistrationScreen";
import Dashboard from "./src/screens/Dashboard";
import LiveTrackingScreen from "./src/screens/LiveTrackingScreen";
import LoadUnloadInterface from "./src/screens/LoadUnloadInterface";
import DelayReportingForm from "./src/screens/DelayReportingForm";
import AlertsMessages from "./src/screens/AlertsMessages";

// Import Auth Service
import AuthService from "./src/services/authService";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("login");
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    const unsubscribe = AuthService.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get driver data from Firestore
          const driverData = await AuthService.getCurrentDriverData(
            firebaseUser.uid
          );
          setUser({
            uid: firebaseUser.uid,
            ...driverData,
          });
          setCurrentScreen("dashboard");
        } catch (error) {
          console.error("Error loading user data:", error);
          Alert.alert("Error", "Failed to load user data. Please login again.");
          await AuthService.logout();
        }
      } else {
        setUser(null);
        setCurrentScreen("login");
      }
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await AuthService.logout();
      setUser(null);
      setCurrentScreen("login");
    } catch (error) {
      console.error("Logout error:", error);
      Alert.alert("Error", "Failed to logout. Please try again.");
    }
  };

  const renderScreen = () => {
    if (isLoading) {
      // You can replace this with a proper loading screen component
      return null;
    }

    switch (currentScreen) {
      case "login":
        return <LoginScreen onLogin={setUser} setScreen={setCurrentScreen} />;
      case "register":
        return <RegistrationScreen setScreen={setCurrentScreen} />;
      case "dashboard":
        return (
          <Dashboard
            setScreen={setCurrentScreen}
            user={user}
            onLogout={handleLogout}
          />
        );
      case "tracking":
        return <LiveTrackingScreen setScreen={setCurrentScreen} user={user} />;
      case "loadUnload":
        return <LoadUnloadInterface setScreen={setCurrentScreen} user={user} />;
      case "delayReport":
        return <DelayReportingForm setScreen={setCurrentScreen} user={user} />;
      case "alerts":
        return <AlertsMessages setScreen={setCurrentScreen} user={user} />;
      default:
        return <LoginScreen onLogin={setUser} setScreen={setCurrentScreen} />;
    }
  };

  return <SafeAreaView style={styles.container}>{renderScreen()}</SafeAreaView>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
});
