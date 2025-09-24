// import React, { useState } from "react";
// import { SafeAreaView, StyleSheet } from "react-native";

// // Import all screens
// import LoginScreen from "./src/screens/LoginScreen";
// import Dashboard from "./src/screens/Dashboard";
// import LiveTrackingScreen from "./src/screens/LiveTrackingScreen";
// import LoadUnloadInterface from "./src/screens/LoadUnloadInterface";
// import DelayReportingForm from "./src/screens/DelayReportingForm";
// import AlertsMessages from "./src/screens/AlertsMessages";

// export default function App() {
//   const [currentScreen, setCurrentScreen] = useState("login");
//   const [user, setUser] = useState(null);

//   const renderScreen = () => {
//     switch (currentScreen) {
//       case "login":
//         return <LoginScreen onLogin={setUser} setScreen={setCurrentScreen} />;
//       case "dashboard":
//         return <Dashboard setScreen={setCurrentScreen} user={user} />;
//       case "tracking":
//         return <LiveTrackingScreen setScreen={setCurrentScreen} />;
//       case "loadUnload":
//         return <LoadUnloadInterface setScreen={setCurrentScreen} />;
//       case "delayReport":
//         return <DelayReportingForm setScreen={setCurrentScreen} />;
//       case "alerts":
//         return <AlertsMessages setScreen={setCurrentScreen} />;
//       default:
//         return <LoginScreen onLogin={setUser} setScreen={setCurrentScreen} />;
//     }
//   };

//   return <SafeAreaView style={styles.container}>{renderScreen()}</SafeAreaView>;
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },
// });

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

// import React, { useState } from "react";
// import {
//   View,
//   Text,
//   StyleSheet,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   Alert,
//   FlatList,
//   Modal,
//   Dimensions,
// } from "react-native";
// import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

// const { width, height } = Dimensions.get("window");

// // Main App Component
// export default function TrackHaulApp() {
//   const [currentScreen, setCurrentScreen] = useState("login");
//   const [user, setUser] = useState(null);

//   const renderScreen = () => {
//     switch (currentScreen) {
//       case "login":
//         return <LoginScreen onLogin={setUser} setScreen={setCurrentScreen} />;
//       case "dashboard":
//         return <Dashboard setScreen={setCurrentScreen} user={user} />;
//       case "tracking":
//         return <LiveTrackingScreen setScreen={setCurrentScreen} />;
//       case "loadUnload":
//         return <LoadUnloadInterface setScreen={setCurrentScreen} />;
//       case "delayReport":
//         return <DelayReportingForm setScreen={setCurrentScreen} />;
//       case "alerts":
//         return <AlertsMessages setScreen={setCurrentScreen} />;
//       default:
//         return <LoginScreen onLogin={setUser} setScreen={setCurrentScreen} />;
//     }
//   };

//   return <SafeAreaView style={styles.container}>{renderScreen()}</SafeAreaView>;
// }

// // 1. Login Screen
// function LoginScreen({ onLogin, setScreen }) {
//   const [employeeId, setEmployeeId] = useState("");
//   const [password, setPassword] = useState("");
//   const [truckNumber, setTruckNumber] = useState("");

//   const handleLogin = () => {
//     if (employeeId && password && truckNumber) {
//       onLogin({ employeeId, truckNumber });
//       setScreen("dashboard");
//     } else {
//       Alert.alert("Error", "Please fill all fields");
//     }
//   };

//   return (
//     <View style={styles.loginContainer}>
//       <View style={styles.loginHeader}>
//         <FontAwesome5 name="truck" size={60} color="#2E7D8F" />
//         <Text style={styles.appTitle}>TrackHaul</Text>
//         <Text style={styles.subtitle}>Department of Posts - RTN</Text>
//       </View>

//       <View style={styles.loginForm}>
//         <View style={styles.inputContainer}>
//           <Ionicons
//             name="person"
//             size={20}
//             color="#666"
//             style={styles.inputIcon}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Employee ID"
//             value={employeeId}
//             onChangeText={setEmployeeId}
//           />
//         </View>

//         <View style={styles.inputContainer}>
//           <Ionicons
//             name="lock-closed"
//             size={20}
//             color="#666"
//             style={styles.inputIcon}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Password"
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />
//         </View>

//         <View style={styles.inputContainer}>
//           <FontAwesome5
//             name="truck"
//             size={18}
//             color="#666"
//             style={styles.inputIcon}
//           />
//           <TextInput
//             style={styles.input}
//             placeholder="Truck Number"
//             value={truckNumber}
//             onChangeText={setTruckNumber}
//           />
//         </View>

//         <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
//           <Text style={styles.loginButtonText}>LOGIN</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// // 2. Dashboard Screen
// function Dashboard({ setScreen, user }) {
//   const tripData = {
//     routeName: "Ahmedabad-Ajmer-Jaipur",
//     currentLocation: "En route to Ajmer",
//     progress: 45,
//     capacityUtilization: 80,
//     nextStop: "Ajmer (2.5 hrs)",
//     totalDistance: "520 KM",
//     completedDistance: "234 KM",
//   };

//   const quickStats = [
//     { label: "Current Load", value: "8.2T", icon: "cube" },
//     { label: "Capacity Used", value: "80%", icon: "pie-chart" },
//     { label: "ETA Next Stop", value: "2.5h", icon: "time" },
//     { label: "Fuel Level", value: "68%", icon: "car" },
//   ];

//   return (
//     <ScrollView style={styles.dashboardContainer}>
//       <View style={styles.dashboardHeader}>
//         <View>
//           <Text style={styles.welcomeText}>Welcome, {user?.employeeId}</Text>
//           <Text style={styles.truckText}>Truck: {user?.truckNumber}</Text>
//         </View>
//         <TouchableOpacity onPress={() => setScreen("alerts")}>
//           <Ionicons name="notifications" size={24} color="#2E7D8F" />
//         </TouchableOpacity>
//       </View>

//       <View style={styles.tripCard}>
//         <Text style={styles.cardTitle}>Current Trip</Text>
//         <Text style={styles.routeName}>{tripData.routeName}</Text>
//         <Text style={styles.currentLocation}>{tripData.currentLocation}</Text>

//         <View style={styles.progressContainer}>
//           <Text style={styles.progressText}>Trip Progress</Text>
//           <View style={styles.progressBar}>
//             <View
//               style={[styles.progressFill, { width: `${tripData.progress}%` }]}
//             />
//           </View>
//           <Text style={styles.progressPercent}>{tripData.progress}%</Text>
//         </View>
//       </View>

//       <View style={styles.statsGrid}>
//         {quickStats.map((stat, index) => (
//           <View key={index} style={styles.statCard}>
//             <Ionicons name={stat.icon} size={24} color="#2E7D8F" />
//             <Text style={styles.statValue}>{stat.value}</Text>
//             <Text style={styles.statLabel}>{stat.label}</Text>
//           </View>
//         ))}
//       </View>

//       <View style={styles.actionButtons}>
//         <TouchableOpacity
//           style={styles.actionButton}
//           onPress={() => setScreen("tracking")}
//         >
//           <Ionicons name="location" size={20} color="white" />
//           <Text style={styles.actionButtonText}>Live Tracking</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.actionButton}
//           onPress={() => setScreen("loadUnload")}
//         >
//           <MaterialIcons name="inventory" size={20} color="white" />
//           <Text style={styles.actionButtonText}>Load/Unload</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.actionButton, styles.warningButton]}
//           onPress={() => setScreen("delayReport")}
//         >
//           <Ionicons name="warning" size={20} color="white" />
//           <Text style={styles.actionButtonText}>Report Delay</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// // 3. Live Tracking Screen
// function LiveTrackingScreen({ setScreen }) {
//   const [isTracking, setIsTracking] = useState(true);

//   const trackingData = {
//     currentSpeed: 65,
//     maxSpeed: 80,
//     lastUpdate: "2 min ago",
//     coordinates: "Lat: 26.9124, Long: 75.7873",
//     distanceToNext: "142 KM",
//     estimatedTime: "2h 15m",
//   };

//   const routePoints = [
//     { name: "Ahmedabad", status: "completed", time: "08:00 AM" },
//     { name: "Udaipur", status: "completed", time: "12:30 PM" },
//     { name: "Ajmer", status: "current", time: "04:45 PM (ETA)" },
//     { name: "Jaipur", status: "pending", time: "07:30 PM (ETA)" },
//   ];

//   return (
//     <View style={styles.trackingContainer}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => setScreen("dashboard")}>
//           <Ionicons name="arrow-back" size={24} color="#2E7D8F" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Live Tracking</Text>
//         <TouchableOpacity onPress={() => setIsTracking(!isTracking)}>
//           <Ionicons
//             name={isTracking ? "pause" : "play"}
//             size={24}
//             color={isTracking ? "#E74C3C" : "#27AE60"}
//           />
//         </TouchableOpacity>
//       </View>

//       <View style={styles.mapPlaceholder}>
//         <Ionicons name="map" size={80} color="#BDC3C7" />
//         <Text style={styles.mapText}>Map View</Text>
//         <Text style={styles.mapSubtext}>GPS Tracking Active</Text>
//       </View>

//       <View style={styles.trackingInfo}>
//         <View style={styles.trackingRow}>
//           <Text style={styles.trackingLabel}>Current Speed:</Text>
//           <Text style={styles.trackingValue}>
//             {trackingData.currentSpeed} km/h
//           </Text>
//         </View>
//         <View style={styles.trackingRow}>
//           <Text style={styles.trackingLabel}>Coordinates:</Text>
//           <Text style={styles.trackingValue}>{trackingData.coordinates}</Text>
//         </View>
//         <View style={styles.trackingRow}>
//           <Text style={styles.trackingLabel}>Distance to Ajmer:</Text>
//           <Text style={styles.trackingValue}>
//             {trackingData.distanceToNext}
//           </Text>
//         </View>
//         <View style={styles.trackingRow}>
//           <Text style={styles.trackingLabel}>ETA:</Text>
//           <Text style={styles.trackingValue}>{trackingData.estimatedTime}</Text>
//         </View>
//       </View>

//       <View style={styles.routeProgress}>
//         <Text style={styles.sectionTitle}>Route Progress</Text>
//         {routePoints.map((point, index) => (
//           <View key={index} style={styles.routePoint}>
//             <View
//               style={[
//                 styles.routeIndicator,
//                 {
//                   backgroundColor:
//                     point.status === "completed"
//                       ? "#27AE60"
//                       : point.status === "current"
//                       ? "#F39C12"
//                       : "#BDC3C7",
//                 },
//               ]}
//             />
//             <View style={styles.routeInfo}>
//               <Text style={styles.routePointName}>{point.name}</Text>
//               <Text style={styles.routePointTime}>{point.time}</Text>
//             </View>
//           </View>
//         ))}
//       </View>
//     </View>
//   );
// }

// // 4. Load/Unload Interface
// function LoadUnloadInterface({ setScreen }) {
//   const [selectedAction, setSelectedAction] = useState("load");
//   const [weight, setWeight] = useState("");
//   const [itemType, setItemType] = useState("parcels");

//   const currentLoad = {
//     totalCapacity: 10000,
//     currentWeight: 8200,
//     availableCapacity: 1800,
//     utilizationPercent: 82,
//   };

//   const handleSubmit = () => {
//     Alert.alert("Success", `${selectedAction} operation recorded successfully`);
//     setWeight("");
//   };

//   return (
//     <ScrollView style={styles.loadUnloadContainer}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => setScreen("dashboard")}>
//           <Ionicons name="arrow-back" size={24} color="#2E7D8F" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Load/Unload</Text>
//         <View />
//       </View>

//       <View style={styles.capacityCard}>
//         <Text style={styles.cardTitle}>Current Capacity Status</Text>
//         <View style={styles.capacityInfo}>
//           <View style={styles.capacityItem}>
//             <Text style={styles.capacityLabel}>Current Load</Text>
//             <Text style={styles.capacityValue}>
//               {currentLoad.currentWeight} kg
//             </Text>
//           </View>
//           <View style={styles.capacityItem}>
//             <Text style={styles.capacityLabel}>Available</Text>
//             <Text style={styles.capacityValue}>
//               {currentLoad.availableCapacity} kg
//             </Text>
//           </View>
//           <View style={styles.capacityItem}>
//             <Text style={styles.capacityLabel}>Utilization</Text>
//             <Text style={styles.capacityValue}>
//               {currentLoad.utilizationPercent}%
//             </Text>
//           </View>
//         </View>

//         <View style={styles.capacityBarContainer}>
//           <View style={styles.capacityBar}>
//             <View
//               style={[
//                 styles.capacityFill,
//                 { width: `${currentLoad.utilizationPercent}%` },
//               ]}
//             />
//           </View>
//         </View>
//       </View>

//       <View style={styles.actionSelector}>
//         <TouchableOpacity
//           style={[
//             styles.selectorButton,
//             selectedAction === "load" && styles.selectorButtonActive,
//           ]}
//           onPress={() => setSelectedAction("load")}
//         >
//           <Text
//             style={[
//               styles.selectorButtonText,
//               selectedAction === "load" && styles.selectorButtonTextActive,
//             ]}
//           >
//             LOAD
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[
//             styles.selectorButton,
//             selectedAction === "unload" && styles.selectorButtonActive,
//           ]}
//           onPress={() => setSelectedAction("unload")}
//         >
//           <Text
//             style={[
//               styles.selectorButtonText,
//               selectedAction === "unload" && styles.selectorButtonTextActive,
//             ]}
//           >
//             UNLOAD
//           </Text>
//         </TouchableOpacity>
//       </View>

//       <View style={styles.inputSection}>
//         <Text style={styles.sectionTitle}>Item Details</Text>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Item Type</Text>
//           <View style={styles.pickerContainer}>
//             <TouchableOpacity style={styles.pickerButton}>
//               <Text style={styles.pickerText}>
//                 {itemType === "parcels" ? "Parcels" : "Mail"}
//               </Text>
//               <Ionicons name="chevron-down" size={20} color="#666" />
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Weight (kg)</Text>
//           <TextInput
//             style={styles.weightInput}
//             placeholder="Enter weight"
//             value={weight}
//             onChangeText={setWeight}
//             keyboardType="numeric"
//           />
//         </View>

//         <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
//           <Text style={styles.submitButtonText}>
//             RECORD {selectedAction.toUpperCase()}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// // 5. Delay Reporting Form
// function DelayReportingForm({ setScreen }) {
//   const [delayReason, setDelayReason] = useState("");
//   const [description, setDescription] = useState("");
//   const [estimatedDelay, setEstimatedDelay] = useState("");

//   const delayReasons = [
//     "Vehicle Breakdown",
//     "Traffic Congestion",
//     "Weather Conditions",
//     "Road Construction",
//     "Detention at Touch Point",
//     "Fuel Issue",
//     "Others",
//   ];

//   const handleSubmit = () => {
//     if (delayReason && estimatedDelay) {
//       Alert.alert("Reported", "Delay has been reported successfully");
//       setDelayReason("");
//       setDescription("");
//       setEstimatedDelay("");
//     } else {
//       Alert.alert("Error", "Please fill required fields");
//     }
//   };

//   return (
//     <ScrollView style={styles.delayFormContainer}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => setScreen("dashboard")}>
//           <Ionicons name="arrow-back" size={24} color="#2E7D8F" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Report Delay</Text>
//         <View />
//       </View>

//       <View style={styles.alertBox}>
//         <Ionicons name="warning" size={24} color="#E74C3C" />
//         <Text style={styles.alertText}>
//           Report any delays immediately for real-time schedule adjustment
//         </Text>
//       </View>

//       <View style={styles.formSection}>
//         <Text style={styles.sectionTitle}>Delay Information</Text>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Reason for Delay *</Text>
//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             style={styles.reasonScroll}
//           >
//             {delayReasons.map((reason, index) => (
//               <TouchableOpacity
//                 key={index}
//                 style={[
//                   styles.reasonChip,
//                   delayReason === reason && styles.reasonChipActive,
//                 ]}
//                 onPress={() => setDelayReason(reason)}
//               >
//                 <Text
//                   style={[
//                     styles.reasonChipText,
//                     delayReason === reason && styles.reasonChipTextActive,
//                   ]}
//                 >
//                   {reason}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </ScrollView>
//         </View>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Estimated Delay (minutes) *</Text>
//           <TextInput
//             style={styles.delayInput}
//             placeholder="Enter delay in minutes"
//             value={estimatedDelay}
//             onChangeText={setEstimatedDelay}
//             keyboardType="numeric"
//           />
//         </View>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Additional Description</Text>
//           <TextInput
//             style={styles.descriptionInput}
//             placeholder="Provide additional details..."
//             value={description}
//             onChangeText={setDescription}
//             multiline
//             numberOfLines={4}
//           />
//         </View>

//         <TouchableOpacity style={styles.reportButton} onPress={handleSubmit}>
//           <Ionicons name="send" size={20} color="white" />
//           <Text style={styles.reportButtonText}>REPORT DELAY</Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// }

// // 6. Alerts & Messages Screen
// function AlertsMessages({ setScreen }) {
//   const [activeTab, setActiveTab] = useState("alerts");

//   const alerts = [
//     {
//       id: 1,
//       type: "warning",
//       title: "Route Deviation Detected",
//       message: "Vehicle detected outside geofenced route near Udaipur",
//       time: "10 min ago",
//       priority: "high",
//     },
//     {
//       id: 2,
//       type: "info",
//       title: "Schedule Update",
//       message: "ETA to Ajmer updated due to traffic conditions",
//       time: "25 min ago",
//       priority: "medium",
//     },
//     {
//       id: 3,
//       type: "success",
//       title: "Load Optimization Alert",
//       message: "3PL partner available for 20% spare capacity",
//       time: "1 hour ago",
//       priority: "low",
//     },
//   ];

//   const messages = [
//     {
//       id: 1,
//       sender: "Control Center",
//       message: "Please confirm arrival at Udaipur checkpoint",
//       time: "15 min ago",
//       unread: true,
//     },
//     {
//       id: 2,
//       sender: "Route Supervisor",
//       message: "Weather alert: Heavy rain expected on Ajmer-Jaipur stretch",
//       time: "45 min ago",
//       unread: false,
//     },
//     {
//       id: 3,
//       sender: "System",
//       message: "Fuel level low alert cleared after refuel at Udaipur",
//       time: "2 hours ago",
//       unread: false,
//     },
//   ];

//   const renderAlert = ({ item }) => (
//     <View style={styles.alertItem}>
//       <View style={styles.alertHeader}>
//         <Ionicons
//           name={
//             item.type === "warning"
//               ? "warning"
//               : item.type === "success"
//               ? "checkmark-circle"
//               : "information-circle"
//           }
//           size={24}
//           color={
//             item.type === "warning"
//               ? "#E74C3C"
//               : item.type === "success"
//               ? "#27AE60"
//               : "#3498DB"
//           }
//         />
//         <View style={styles.alertContent}>
//           <Text style={styles.alertTitle}>{item.title}</Text>
//           <Text style={styles.alertTime}>{item.time}</Text>
//         </View>
//         <View
//           style={[
//             styles.priorityBadge,
//             {
//               backgroundColor:
//                 item.priority === "high"
//                   ? "#E74C3C"
//                   : item.priority === "medium"
//                   ? "#F39C12"
//                   : "#95A5A6",
//             },
//           ]}
//         >
//           <Text style={styles.priorityText}>{item.priority}</Text>
//         </View>
//       </View>
//       <Text style={styles.alertMessage}>{item.message}</Text>
//     </View>
//   );

//   const renderMessage = ({ item }) => (
//     <View style={[styles.messageItem, item.unread && styles.unreadMessage]}>
//       <View style={styles.messageHeader}>
//         <Text style={styles.messageSender}>{item.sender}</Text>
//         <Text style={styles.messageTime}>{item.time}</Text>
//         {item.unread && <View style={styles.unreadDot} />}
//       </View>
//       <Text style={styles.messageText}>{item.message}</Text>
//     </View>
//   );

//   return (
//     <View style={styles.alertsContainer}>
//       <View style={styles.header}>
//         <TouchableOpacity onPress={() => setScreen("dashboard")}>
//           <Ionicons name="arrow-back" size={24} color="#2E7D8F" />
//         </TouchableOpacity>
//         <Text style={styles.headerTitle}>Notifications</Text>
//         <TouchableOpacity>
//           <Ionicons name="settings" size={24} color="#2E7D8F" />
//         </TouchableOpacity>
//       </View>

//       <View style={styles.tabContainer}>
//         <TouchableOpacity
//           style={[styles.tab, activeTab === "alerts" && styles.activeTab]}
//           onPress={() => setActiveTab("alerts")}
//         >
//           <Text
//             style={[
//               styles.tabText,
//               activeTab === "alerts" && styles.activeTabText,
//             ]}
//           >
//             Alerts ({alerts.length})
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={[styles.tab, activeTab === "messages" && styles.activeTab]}
//           onPress={() => setActiveTab("messages")}
//         >
//           <Text
//             style={[
//               styles.tabText,
//               activeTab === "messages" && styles.activeTabText,
//             ]}
//           >
//             Messages ({messages.filter((m) => m.unread).length})
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {activeTab === "alerts" ? (
//         <FlatList
//           data={alerts}
//           renderItem={renderAlert}
//           keyExtractor={(item) => item.id.toString()}
//           style={styles.listContainer}
//         />
//       ) : (
//         <FlatList
//           data={messages}
//           renderItem={renderMessage}
//           keyExtractor={(item) => item.id.toString()}
//           style={styles.listContainer}
//         />
//       )}
//     </View>
//   );
// }

// // Styles
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },

//   // Login Screen Styles
//   loginContainer: {
//     flex: 1,
//     justifyContent: "center",
//     paddingHorizontal: 30,
//     backgroundColor: "#FFFFFF",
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
//   loginForm: {
//     width: "100%",
//   },
//   inputContainer: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#F8F9FA",
//     borderRadius: 10,
//     marginBottom: 15,
//     paddingHorizontal: 15,
//     height: 50,
//   },
//   inputIcon: {
//     marginRight: 10,
//   },
//   input: {
//     flex: 1,
//     fontSize: 16,
//   },
//   loginButton: {
//     backgroundColor: "#2E7D8F",
//     borderRadius: 10,
//     height: 50,
//     justifyContent: "center",
//     alignItems: "center",
//     marginTop: 20,
//   },
//   loginButtonText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "bold",
//   },

//   // Dashboard Styles
//   dashboardContainer: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },
//   dashboardHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 20,
//     backgroundColor: "#FFFFFF",
//   },
//   welcomeText: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#2C3E50",
//   },
//   truckText: {
//     fontSize: 14,
//     color: "#7F8C8D",
//     marginTop: 2,
//   },
//   tripCard: {
//     backgroundColor: "#FFFFFF",
//     margin: 20,
//     padding: 20,
//     borderRadius: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   cardTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#2C3E50",
//     marginBottom: 10,
//   },
//   routeName: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2E7D8F",
//     marginBottom: 5,
//   },
//   currentLocation: {
//     fontSize: 14,
//     color: "#7F8C8D",
//     marginBottom: 15,
//   },
//   progressContainer: {
//     marginTop: 10,
//   },
//   progressText: {
//     fontSize: 14,
//     color: "#2C3E50",
//     marginBottom: 8,
//   },
//   progressBar: {
//     height: 8,
//     backgroundColor: "#ECF0F1",
//     borderRadius: 4,
//     overflow: "hidden",
//   },
//   progressFill: {
//     height: "100%",
//     backgroundColor: "#2E7D8F",
//   },
//   progressPercent: {
//     fontSize: 12,
//     color: "#7F8C8D",
//     textAlign: "right",
//     marginTop: 5,
//   },
//   statsGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     paddingHorizontal: 20,
//     justifyContent: "space-between",
//   },
//   statCard: {
//     backgroundColor: "#FFFFFF",
//     width: (width - 50) / 2,
//     padding: 15,
//     borderRadius: 10,
//     alignItems: "center",
//     marginBottom: 10,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   statValue: {
//     fontSize: 20,
//     fontWeight: "bold",
//     color: "#2E7D8F",
//     marginTop: 8,
//   },
//   statLabel: {
//     fontSize: 12,
//     color: "#7F8C8D",
//     marginTop: 4,
//     textAlign: "center",
//   },
//   actionButtons: {
//     padding: 20,
//     gap: 15,
//   },
//   actionButton: {
//     backgroundColor: "#2E7D8F",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 15,
//     borderRadius: 10,
//     gap: 10,
//   },
//   warningButton: {
//     backgroundColor: "#E74C3C",
//   },
//   actionButtonText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "600",
//   },

//   // Common Header Styles
//   header: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 20,
//     backgroundColor: "#FFFFFF",
//     borderBottomWidth: 1,
//     borderBottomColor: "#ECF0F1",
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//     color: "#2C3E50",
//   },

//   // Tracking Screen Styles
//   trackingContainer: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },
//   mapPlaceholder: {
//     height: 250,
//     backgroundColor: "#ECF0F1",
//     justifyContent: "center",
//     alignItems: "center",
//     margin: 20,
//     borderRadius: 15,
//   },
//   mapText: {
//     fontSize: 18,
//     color: "#7F8C8D",
//     marginTop: 10,
//   },
//   mapSubtext: {
//     fontSize: 14,
//     color: "#95A5A6",
//     marginTop: 5,
//   },
//   trackingInfo: {
//     backgroundColor: "#FFFFFF",
//     margin: 20,
//     padding: 20,
//     borderRadius: 15,
//   },
//   trackingRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingVertical: 8,
//     borderBottomWidth: 1,
//     borderBottomColor: "#ECF0F1",
//   },
//   trackingLabel: {
//     fontSize: 14,
//     color: "#7F8C8D",
//     flex: 1,
//   },
//   trackingValue: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#2C3E50",
//     flex: 1,
//     textAlign: "right",
//   },
//   routeProgress: {
//     backgroundColor: "#FFFFFF",
//     margin: 20,
//     padding: 20,
//     borderRadius: 15,
//   },
//   sectionTitle: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#2C3E50",
//     marginBottom: 15,
//   },
//   routePoint: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 15,
//   },
//   routeIndicator: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     marginRight: 15,
//   },
//   routeInfo: {
//     flex: 1,
//   },
//   routePointName: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#2C3E50",
//   },
//   routePointTime: {
//     fontSize: 14,
//     color: "#7F8C8D",
//     marginTop: 2,
//   },

//   // Load/Unload Screen Styles
//   loadUnloadContainer: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },
//   capacityCard: {
//     backgroundColor: "#FFFFFF",
//     margin: 20,
//     padding: 20,
//     borderRadius: 15,
//   },
//   capacityInfo: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginVertical: 15,
//   },
//   capacityItem: {
//     alignItems: "center",
//   },
//   capacityLabel: {
//     fontSize: 12,
//     color: "#7F8C8D",
//     marginBottom: 5,
//   },
//   capacityValue: {
//     fontSize: 16,
//     fontWeight: "bold",
//     color: "#2E7D8F",
//   },
//   capacityBarContainer: {
//     marginTop: 15,
//   },
//   capacityBar: {
//     height: 10,
//     backgroundColor: "#ECF0F1",
//     borderRadius: 5,
//     overflow: "hidden",
//   },
//   capacityFill: {
//     height: "100%",
//     backgroundColor: "#2E7D8F",
//   },
//   actionSelector: {
//     flexDirection: "row",
//     marginHorizontal: 20,
//     marginBottom: 20,
//     backgroundColor: "#FFFFFF",
//     borderRadius: 10,
//     padding: 5,
//   },
//   selectorButton: {
//     flex: 1,
//     padding: 12,
//     alignItems: "center",
//     borderRadius: 8,
//   },
//   selectorButtonActive: {
//     backgroundColor: "#2E7D8F",
//   },
//   selectorButtonText: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#7F8C8D",
//   },
//   selectorButtonTextActive: {
//     color: "#FFFFFF",
//   },
//   inputSection: {
//     backgroundColor: "#FFFFFF",
//     margin: 20,
//     padding: 20,
//     borderRadius: 15,
//   },
//   inputGroup: {
//     marginBottom: 20,
//   },
//   inputLabel: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#2C3E50",
//     marginBottom: 8,
//   },
//   pickerContainer: {
//     borderWidth: 1,
//     borderColor: "#ECF0F1",
//     borderRadius: 8,
//   },
//   pickerButton: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     padding: 12,
//   },
//   pickerText: {
//     fontSize: 16,
//     color: "#2C3E50",
//   },
//   weightInput: {
//     borderWidth: 1,
//     borderColor: "#ECF0F1",
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//   },
//   submitButton: {
//     backgroundColor: "#27AE60",
//     padding: 15,
//     borderRadius: 10,
//     alignItems: "center",
//     marginTop: 10,
//   },
//   submitButtonText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "bold",
//   },

//   // Delay Reporting Screen Styles
//   delayFormContainer: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },
//   alertBox: {
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#FADBD8",
//     margin: 20,
//     padding: 15,
//     borderRadius: 10,
//     borderLeftWidth: 4,
//     borderLeftColor: "#E74C3C",
//   },
//   alertText: {
//     fontSize: 14,
//     color: "#C0392B",
//     marginLeft: 10,
//     flex: 1,
//   },
//   formSection: {
//     backgroundColor: "#FFFFFF",
//     margin: 20,
//     padding: 20,
//     borderRadius: 15,
//   },
//   reasonScroll: {
//     marginTop: 10,
//   },
//   reasonChip: {
//     backgroundColor: "#ECF0F1",
//     paddingHorizontal: 15,
//     paddingVertical: 8,
//     borderRadius: 20,
//     marginRight: 10,
//   },
//   reasonChipActive: {
//     backgroundColor: "#2E7D8F",
//   },
//   reasonChipText: {
//     fontSize: 14,
//     color: "#7F8C8D",
//   },
//   reasonChipTextActive: {
//     color: "#FFFFFF",
//   },
//   delayInput: {
//     borderWidth: 1,
//     borderColor: "#ECF0F1",
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//     marginTop: 8,
//   },
//   descriptionInput: {
//     borderWidth: 1,
//     borderColor: "#ECF0F1",
//     borderRadius: 8,
//     padding: 12,
//     fontSize: 16,
//     marginTop: 8,
//     textAlignVertical: "top",
//     minHeight: 80,
//   },
//   reportButton: {
//     backgroundColor: "#E74C3C",
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "center",
//     padding: 15,
//     borderRadius: 10,
//     marginTop: 20,
//     gap: 10,
//   },
//   reportButtonText: {
//     color: "#FFFFFF",
//     fontSize: 16,
//     fontWeight: "bold",
//   },

//   // Alerts & Messages Screen Styles
//   alertsContainer: {
//     flex: 1,
//     backgroundColor: "#F8F9FA",
//   },
//   tabContainer: {
//     flexDirection: "row",
//     backgroundColor: "#FFFFFF",
//     paddingHorizontal: 20,
//   },
//   tab: {
//     flex: 1,
//     paddingVertical: 15,
//     alignItems: "center",
//     borderBottomWidth: 2,
//     borderBottomColor: "transparent",
//   },
//   activeTab: {
//     borderBottomColor: "#2E7D8F",
//   },
//   tabText: {
//     fontSize: 16,
//     color: "#7F8C8D",
//   },
//   activeTabText: {
//     color: "#2E7D8F",
//     fontWeight: "600",
//   },
//   listContainer: {
//     flex: 1,
//     padding: 20,
//   },
//   alertItem: {
//     backgroundColor: "#FFFFFF",
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   alertHeader: {
//     flexDirection: "row",
//     alignItems: "center",
//     marginBottom: 10,
//   },
//   alertContent: {
//     flex: 1,
//     marginLeft: 15,
//   },
//   alertTitle: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#2C3E50",
//   },
//   alertTime: {
//     fontSize: 12,
//     color: "#7F8C8D",
//     marginTop: 2,
//   },
//   priorityBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   priorityText: {
//     fontSize: 10,
//     color: "#FFFFFF",
//     fontWeight: "bold",
//     textTransform: "uppercase",
//   },
//   alertMessage: {
//     fontSize: 14,
//     color: "#34495E",
//     lineHeight: 20,
//   },
//   messageItem: {
//     backgroundColor: "#FFFFFF",
//     padding: 15,
//     borderRadius: 10,
//     marginBottom: 15,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   unreadMessage: {
//     borderLeftWidth: 4,
//     borderLeftColor: "#2E7D8F",
//   },
//   messageHeader: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     marginBottom: 8,
//   },
//   messageSender: {
//     fontSize: 16,
//     fontWeight: "600",
//     color: "#2E7D8F",
//   },
//   messageTime: {
//     fontSize: 12,
//     color: "#7F8C8D",
//   },
//   unreadDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: "#E74C3C",
//     marginLeft: 10,
//   },
//   messageText: {
//     fontSize: 14,
//     color: "#34495E",
//     lineHeight: 20,
//   },
// });
