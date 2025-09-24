import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  RefreshControl,
  Dimensions,
  Alert,
} from "react-native";
import { Ionicons, MaterialIcons, FontAwesome5 } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function Dashboard({ setScreen, user }) {
  const [refreshing, setRefreshing] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Sample data - would come from API
  const [tripData, setTripData] = useState({
    routeName: "Ahmedabad-Ajmer-Jaipur",
    currentLocation: "En route to Ajmer",
    progress: 45,
    capacityUtilization: 80,
    nextStop: "Ajmer",
    nextStopETA: "2.5 hrs",
    totalDistance: "520 KM",
    completedDistance: "234 KM",
    startTime: "08:00 AM",
    estimatedArrival: "07:30 PM",
  });

  const quickStats = [
    {
      label: "Current Load",
      value: "8.2T",
      icon: "cube-outline",
      color: "#3498DB",
      trend: "stable",
    },
    {
      label: "Capacity Used",
      value: `${tripData.capacityUtilization}%`,
      icon: "pie-chart-outline",
      color: tripData.capacityUtilization > 85 ? "#E74C3C" : "#27AE60",
      trend: "up",
    },
    {
      label: "ETA Next Stop",
      value: tripData.nextStopETA,
      icon: "time-outline",
      color: "#F39C12",
      trend: "stable",
    },
    {
      label: "Fuel Level",
      value: "68%",
      icon: "car-outline",
      color: "#9B59B6",
      trend: "down",
    },
  ];

  const [unreadAlerts, setUnreadAlerts] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert("Updated", "Dashboard data refreshed");
    }, 2000);
  }, []);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", onPress: () => setScreen("login") },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Text style={styles.welcomeText}>Welcome, {user?.employeeId}</Text>
          <Text style={styles.truckText}>Truck: {user?.truckNumber}</Text>
          <Text style={styles.timeText}>
            {currentTime.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.notificationButton}
            onPress={() => setScreen("alerts")}
          >
            <Ionicons name="notifications" size={24} color="#2E7D8F" />
            {unreadAlerts > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadAlerts}</Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={24} color="#E74C3C" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Current Trip Card */}
      <View style={styles.tripCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Current Trip</Text>
          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>ACTIVE</Text>
          </View>
        </View>

        <Text style={styles.routeName}>{tripData.routeName}</Text>
        <Text style={styles.currentLocation}>
          📍 {tripData.currentLocation}
        </Text>

        <View style={styles.tripDetails}>
          <View style={styles.tripDetailItem}>
            <Text style={styles.tripDetailLabel}>Start Time</Text>
            <Text style={styles.tripDetailValue}>{tripData.startTime}</Text>
          </View>
          <View style={styles.tripDetailItem}>
            <Text style={styles.tripDetailLabel}>Next Stop</Text>
            <Text style={styles.tripDetailValue}>{tripData.nextStop}</Text>
          </View>
          <View style={styles.tripDetailItem}>
            <Text style={styles.tripDetailLabel}>ETA</Text>
            <Text style={styles.tripDetailValue}>
              {tripData.estimatedArrival}
            </Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressText}>Trip Progress</Text>
            <Text style={styles.progressDistance}>
              {tripData.completedDistance} / {tripData.totalDistance}
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View
              style={[styles.progressFill, { width: `${tripData.progress}%` }]}
            />
          </View>
          <Text style={styles.progressPercent}>
            {tripData.progress}% Complete
          </Text>
        </View>
      </View>

      {/* Quick Stats Grid */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Quick Stats</Text>
        <View style={styles.statsGrid}>
          {quickStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={styles.statHeader}>
                <Ionicons name={stat.icon} size={24} color={stat.color} />
                <Ionicons
                  name={
                    stat.trend === "up"
                      ? "trending-up"
                      : stat.trend === "down"
                      ? "trending-down"
                      : "remove"
                  }
                  size={16}
                  color={
                    stat.trend === "up"
                      ? "#27AE60"
                      : stat.trend === "down"
                      ? "#E74C3C"
                      : "#95A5A6"
                  }
                />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionSection}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity
          style={[styles.actionButton, styles.primaryAction]}
          onPress={() => setScreen("tracking")}
        >
          <Ionicons name="location" size={20} color="white" />
          <Text style={styles.actionButtonText}>Live Tracking</Text>
          <Ionicons name="chevron-forward" size={20} color="white" />
        </TouchableOpacity>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.actionButton, styles.secondaryAction]}
            onPress={() => setScreen("loadUnload")}
          >
            <MaterialIcons name="inventory" size={20} color="#2E7D8F" />
            <Text style={styles.secondaryActionText}>Load/Unload</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, styles.warningAction]}
            onPress={() => setScreen("delayReport")}
          >
            <Ionicons name="warning" size={20} color="white" />
            <Text style={styles.actionButtonText}>Report Delay</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  userInfo: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  truckText: {
    fontSize: 14,
    color: "#7F8C8D",
    marginTop: 2,
  },
  timeText: {
    fontSize: 12,
    color: "#95A5A6",
    marginTop: 2,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  notificationButton: {
    position: "relative",
    padding: 5,
  },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: "#E74C3C",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  logoutButton: {
    padding: 5,
  },
  tripCard: {
    backgroundColor: "#FFFFFF",
    margin: 20,
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  statusBadge: {
    backgroundColor: "#27AE60",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  routeName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2E7D8F",
    marginBottom: 8,
  },
  currentLocation: {
    fontSize: 14,
    color: "#7F8C8D",
    marginBottom: 20,
  },
  tripDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#E9ECEF",
  },
  tripDetailItem: {
    alignItems: "center",
  },
  tripDetailLabel: {
    fontSize: 12,
    color: "#7F8C8D",
    marginBottom: 4,
  },
  tripDetailValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2C3E50",
  },
  progressContainer: {
    marginTop: 10,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    color: "#2C3E50",
    fontWeight: "600",
  },
  progressDistance: {
    fontSize: 12,
    color: "#7F8C8D",
  },
  progressBar: {
    height: 8,
    backgroundColor: "#E9ECEF",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#2E7D8F",
  },
  progressPercent: {
    fontSize: 12,
    color: "#7F8C8D",
    textAlign: "center",
    marginTop: 5,
  },
  statsSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 15,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  statCard: {
    backgroundColor: "#FFFFFF",
    width: (width - 50) / 2,
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  statHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: "#7F8C8D",
  },
  actionSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    gap: 10,
  },
  primaryAction: {
    backgroundColor: "#2E7D8F",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  secondaryAction: {
    backgroundColor: "#FFFFFF",
    borderWidth: 2,
    borderColor: "#2E7D8F",
    flex: 1,
    marginRight: 10,
  },
  warningAction: {
    backgroundColor: "#E74C3C",
    flex: 1,
  },
  actionRow: {
    flexDirection: "row",
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryActionText: {
    color: "#2E7D8F",
    fontSize: 16,
    fontWeight: "600",
  },
  bottomSpacing: {
    height: 40,
  },
});
