import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  Dimensions,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function LiveTrackingScreen({ setScreen }) {
  const [isTracking, setIsTracking] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  const [trackingData, setTrackingData] = useState({
    currentSpeed: 65,
    maxSpeed: 80,
    avgSpeed: 58,
    lastUpdate: "2 min ago",
    coordinates: { lat: 26.9124, lng: 75.7873 },
    distanceToNext: 142,
    estimatedTime: "2h 15m",
    fuelConsumption: "12.5 L/100km",
    totalDistance: 234,
  });

  const routePoints = [
    {
      name: "Ahmedabad",
      status: "completed",
      time: "08:00 AM",
      actualTime: "08:00 AM",
      delay: 0,
    },
    {
      name: "Udaipur",
      status: "completed",
      time: "12:30 PM",
      actualTime: "12:45 PM",
      delay: 15,
    },
    {
      name: "Ajmer",
      status: "current",
      time: "04:45 PM (ETA)",
      actualTime: "04:55 PM (Updated ETA)",
      delay: 10,
    },
    {
      name: "Jaipur",
      status: "pending",
      time: "07:30 PM (ETA)",
      actualTime: "07:45 PM (Updated ETA)",
      delay: 15,
    },
  ];

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "warning",
      message: "Speed limit: 80 km/h",
      time: "5 min ago",
    },
    {
      id: 2,
      type: "info",
      message: "Fuel station 25km ahead",
      time: "10 min ago",
    },
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      // Simulate real-time data updates
      if (isTracking) {
        setTrackingData((prev) => ({
          ...prev,
          currentSpeed: Math.max(
            45,
            Math.min(85, prev.currentSpeed + (Math.random() - 0.5) * 10)
          ),
          lastUpdate: "Just now",
          totalDistance: prev.totalDistance + 0.1,
        }));
      }
    }, 3000);

    return () => clearInterval(timer);
  }, [isTracking]);

  const toggleTracking = () => {
    setIsTracking(!isTracking);
    Alert.alert(
      "Tracking Status",
      isTracking ? "GPS tracking paused" : "GPS tracking resumed"
    );
  };

  const handleEmergency = () => {
    Alert.alert("Emergency Alert", "Emergency alert sent to control center", [
      { text: "Cancel", style: "cancel" },
      { text: "Send Alert", style: "destructive" },
    ]);
  };

  const getSpeedColor = (speed) => {
    if (speed > 75) return "#E74C3C";
    if (speed > 60) return "#F39C12";
    return "#27AE60";
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen("dashboard")}
        >
          <Ionicons name="arrow-back" size={24} color="#2E7D8F" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Live Tracking</Text>
          <Text style={styles.headerSubtitle}>
            Last updated: {trackingData.lastUpdate}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.trackingToggle}
          onPress={toggleTracking}
        >
          <Ionicons
            name={isTracking ? "pause" : "play"}
            size={24}
            color={isTracking ? "#E74C3C" : "#27AE60"}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Status Bar */}
        <View style={styles.statusBar}>
          <View
            style={[
              styles.statusIndicator,
              {
                backgroundColor: isTracking ? "#27AE60" : "#E74C3C",
              },
            ]}
          >
            <Text style={styles.statusText}>
              {isTracking ? "🟢 TRACKING ACTIVE" : "🔴 TRACKING PAUSED"}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.emergencyButton}
            onPress={handleEmergency}
          >
            <Ionicons name="warning" size={16} color="white" />
            <Text style={styles.emergencyText}>SOS</Text>
          </TouchableOpacity>
        </View>

        {/* Map Placeholder */}
        <View style={styles.mapContainer}>
          <View style={styles.mapPlaceholder}>
            <Ionicons name="map" size={60} color="#BDC3C7" />
            <Text style={styles.mapText}>GPS Map View</Text>
            <Text style={styles.mapCoordinates}>
              {trackingData.coordinates.lat.toFixed(4)}°N,{" "}
              {trackingData.coordinates.lng.toFixed(4)}°E
            </Text>

            {/* Speed Overlay */}
            <View style={styles.speedOverlay}>
              <Text style={styles.speedLabel}>Current Speed</Text>
              <Text
                style={[
                  styles.speedValue,
                  {
                    color: getSpeedColor(trackingData.currentSpeed),
                  },
                ]}
              >
                {Math.round(trackingData.currentSpeed)} km/h
              </Text>
            </View>
          </View>

          {/* Map Controls */}
          <View style={styles.mapControls}>
            <TouchableOpacity style={styles.mapControlButton}>
              <Ionicons name="locate" size={20} color="#2E7D8F" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapControlButton}>
              <Ionicons name="layers" size={20} color="#2E7D8F" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapControlButton}>
              <MaterialIcons name="my-location" size={20} color="#2E7D8F" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tracking Info Cards */}
        <View style={styles.infoCards}>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Ionicons name="speedometer" size={24} color="#3498DB" />
                <Text style={styles.infoLabel}>Avg Speed</Text>
                <Text style={styles.infoValue}>
                  {trackingData.avgSpeed} km/h
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Ionicons name="time" size={24} color="#F39C12" />
                <Text style={styles.infoLabel}>ETA Ajmer</Text>
                <Text style={styles.infoValue}>
                  {trackingData.estimatedTime}
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Ionicons name="navigate" size={24} color="#9B59B6" />
                <Text style={styles.infoLabel}>Distance Left</Text>
                <Text style={styles.infoValue}>
                  {trackingData.distanceToNext} KM
                </Text>
              </View>
              <View style={styles.infoItem}>
                <Ionicons name="car-sport" size={24} color="#E67E22" />
                <Text style={styles.infoLabel}>Fuel Economy</Text>
                <Text style={styles.infoValue}>
                  {trackingData.fuelConsumption}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Route Progress */}
        <View style={styles.routeSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Route Progress</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View Details</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.routeContainer}>
            {routePoints.map((point, index) => (
              <View key={index} style={styles.routePointContainer}>
                <View style={styles.routePoint}>
                  <View
                    style={[
                      styles.routeIndicator,
                      {
                        backgroundColor:
                          point.status === "completed"
                            ? "#27AE60"
                            : point.status === "current"
                            ? "#F39C12"
                            : "#BDC3C7",
                      },
                    ]}
                  >
                    <Ionicons
                      name={
                        point.status === "completed"
                          ? "checkmark"
                          : point.status === "current"
                          ? "location"
                          : "ellipse"
                      }
                      size={12}
                      color="white"
                    />
                  </View>

                  {index < routePoints.length - 1 && (
                    <View
                      style={[
                        styles.routeLine,
                        {
                          backgroundColor:
                            point.status === "completed"
                              ? "#27AE60"
                              : "#E9ECEF",
                        },
                      ]}
                    />
                  )}
                </View>

                <View style={styles.routeInfo}>
                  <View style={styles.routeHeader}>
                    <Text style={styles.routePointName}>{point.name}</Text>
                    {point.delay > 0 && (
                      <View style={styles.delayBadge}>
                        <Text style={styles.delayText}>+{point.delay}m</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.routePointTime}>
                    {point.status === "completed"
                      ? point.actualTime
                      : point.time}
                  </Text>
                  {point.status === "current" && (
                    <Text style={styles.currentLocationText}>
                      📍 Current Location
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Live Alerts */}
        {alerts.length > 0 && (
          <View style={styles.alertsSection}>
            <Text style={styles.sectionTitle}>Live Alerts</Text>
            {alerts.map((alert) => (
              <View key={alert.id} style={styles.alertItem}>
                <Ionicons
                  name={
                    alert.type === "warning" ? "warning" : "information-circle"
                  }
                  size={20}
                  color={alert.type === "warning" ? "#E74C3C" : "#3498DB"}
                />
                <View style={styles.alertContent}>
                  <Text style={styles.alertMessage}>{alert.message}</Text>
                  <Text style={styles.alertTime}>{alert.time}</Text>
                </View>
                <TouchableOpacity>
                  <Ionicons name="close" size={20} color="#95A5A6" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setScreen("loadUnload")}
          >
            <MaterialIcons name="inventory" size={20} color="#2E7D8F" />
            <Text style={styles.actionButtonText}>Load/Unload</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setScreen("delayReport")}
          >
            <Ionicons name="warning-outline" size={20} color="#E74C3C" />
            <Text style={styles.actionButtonText}>Report Issue</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  backButton: {
    padding: 5,
    marginRight: 15,
  },
  headerCenter: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#7F8C8D",
    marginTop: 2,
  },
  trackingToggle: {
    padding: 5,
  },
  scrollContainer: {
    flex: 1,
  },
  statusBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#FFFFFF",
    marginBottom: 1,
  },
  statusIndicator: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  statusText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  emergencyButton: {
    backgroundColor: "#E74C3C",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
  },
  emergencyText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
  mapContainer: {
    position: "relative",
    margin: 20,
  },
  mapPlaceholder: {
    height: 250,
    backgroundColor: "#E8F4FD",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#BDE0FF",
    borderStyle: "dashed",
  },
  mapText: {
    fontSize: 18,
    color: "#7F8C8D",
    marginTop: 10,
    fontWeight: "600",
  },
  mapCoordinates: {
    fontSize: 12,
    color: "#95A5A6",
    marginTop: 5,
  },
  speedOverlay: {
    position: "absolute",
    top: 15,
    right: 15,
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  speedLabel: {
    fontSize: 12,
    color: "#7F8C8D",
  },
  speedValue: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 2,
  },
  mapControls: {
    position: "absolute",
    bottom: 15,
    right: 15,
    flexDirection: "row",
    gap: 10,
  },
  mapControlButton: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    padding: 10,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoCards: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  infoItem: {
    alignItems: "center",
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: "#7F8C8D",
    marginTop: 8,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  routeSection: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  viewAllText: {
    fontSize: 14,
    color: "#2E7D8F",
    fontWeight: "600",
  },
  routeContainer: {
    paddingLeft: 10,
  },
  routePointContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  routePoint: {
    alignItems: "center",
    marginRight: 15,
  },
  routeIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  routeLine: {
    width: 3,
    flex: 1,
    marginTop: 5,
  },
  routeInfo: {
    flex: 1,
    paddingTop: 2,
  },
  routeHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  routePointName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
  },
  delayBadge: {
    backgroundColor: "#E74C3C",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginLeft: 10,
  },
  delayText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  routePointTime: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  currentLocationText: {
    fontSize: 12,
    color: "#F39C12",
    fontWeight: "600",
    marginTop: 2,
  },
  alertsSection: {
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  alertItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#F8F9FA",
    borderRadius: 10,
    marginBottom: 10,
  },
  alertContent: {
    flex: 1,
    marginLeft: 15,
  },
  alertMessage: {
    fontSize: 14,
    color: "#2C3E50",
    fontWeight: "500",
  },
  alertTime: {
    fontSize: 12,
    color: "#7F8C8D",
    marginTop: 2,
  },
  actionButtons: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 15,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9ECEF",
    gap: 8,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2C3E50",
  },
  bottomSpacing: {
    height: 40,
  },
});
