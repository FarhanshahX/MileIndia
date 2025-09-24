import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  Alert,
  Modal,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function AlertsMessages({ setScreen }) {
  const [activeTab, setActiveTab] = useState("alerts");
  const [refreshing, setRefreshing] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showAlertModal, setShowAlertModal] = useState(false);

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "critical",
      title: "Route Deviation Detected",
      message:
        "Vehicle detected outside geofenced route near Udaipur bypass. Immediate attention required.",
      time: "10 min ago",
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      priority: "high",
      read: false,
      category: "security",
      actions: ["Acknowledge", "Report Issue"],
    },
    {
      id: 2,
      type: "warning",
      title: "Speed Limit Exceeded",
      message: "Current speed: 85 km/h. Speed limit for this route: 80 km/h.",
      time: "15 min ago",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      priority: "medium",
      read: false,
      category: "safety",
      actions: ["Acknowledge"],
    },
    {
      id: 3,
      type: "info",
      title: "Schedule Update",
      message:
        "ETA to Ajmer updated to 4:55 PM due to traffic conditions. Downstream schedules adjusted.",
      time: "25 min ago",
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
      priority: "medium",
      read: true,
      category: "schedule",
      actions: ["View Details"],
    },
    {
      id: 4,
      type: "success",
      title: "3PL Capacity Sharing",
      message:
        "Partner available for 20% spare capacity utilization. Revenue opportunity: ₹3,200.",
      time: "1 hour ago",
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      priority: "low",
      read: true,
      category: "business",
      actions: ["Accept", "Decline", "View Details"],
    },
    {
      id: 5,
      type: "warning",
      title: "Fuel Level Alert",
      message: "Current fuel level: 25%. Nearest fuel station: 15 km ahead.",
      time: "2 hours ago",
      timestamp: new Date(Date.now() - 120 * 60 * 1000),
      priority: "medium",
      read: true,
      category: "maintenance",
      actions: ["Plan Refuel", "Find Stations"],
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Control Center",
      senderType: "system",
      message:
        "Please confirm arrival at Udaipur checkpoint and provide current load status.",
      time: "15 min ago",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      unread: true,
      priority: "high",
    },
    {
      id: 2,
      sender: "Route Supervisor - Rajesh Kumar",
      senderType: "human",
      message:
        "Weather alert: Heavy rain expected on Ajmer-Jaipur stretch from 6 PM. Drive carefully.",
      time: "45 min ago",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
      unread: true,
      priority: "medium",
    },
    {
      id: 3,
      sender: "System Notification",
      senderType: "system",
      message:
        "Fuel level low alert cleared after successful refuel at Udaipur HP Petrol Pump.",
      time: "2 hours ago",
      timestamp: new Date(Date.now() - 120 * 60 * 1000),
      unread: false,
      priority: "low",
    },
    {
      id: 4,
      sender: "Dispatch Center",
      senderType: "system",
      message:
        "New pickup added to your route: 15 parcels (125 kg) from Ajmer Sorting Office.",
      time: "3 hours ago",
      timestamp: new Date(Date.now() - 180 * 60 * 1000),
      unread: false,
      priority: "medium",
    },
  ]);

  useEffect(() => {
    // Mark messages as read after viewing
    if (activeTab === "messages") {
      const timer = setTimeout(() => {
        setMessages((prev) => prev.map((msg) => ({ ...msg, unread: false })));
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [activeTab]);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      Alert.alert("Updated", "Notifications refreshed");
    }, 1500);
  }, []);

  const handleAlertAction = (alert, action) => {
    setShowAlertModal(false);
    Alert.alert(action, `${action} action performed for: ${alert.title}`);

    // Mark as read
    setAlerts((prev) =>
      prev.map((a) => (a.id === alert.id ? { ...a, read: true } : a))
    );
  };

  const dismissAlert = (alertId) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== alertId));
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "critical":
        return "alert-circle";
      case "warning":
        return "warning";
      case "success":
        return "checkmark-circle";
      case "info":
        return "information-circle";
      default:
        return "notifications";
    }
  };

  const getAlertColor = (type, priority) => {
    switch (type) {
      case "critical":
        return "#DC2626";
      case "warning":
        return priority === "high" ? "#DC2626" : "#F59E0B";
      case "success":
        return "#059669";
      case "info":
        return "#0891B2";
      default:
        return "#6B7280";
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case "security":
        return "#DC2626";
      case "safety":
        return "#F59E0B";
      case "schedule":
        return "#0891B2";
      case "business":
        return "#059669";
      case "maintenance":
        return "#7C3AED";
      default:
        return "#6B7280";
    }
  };

  const renderAlert = ({ item }) => (
    <TouchableOpacity
      style={[styles.alertItem, !item.read && styles.unreadAlert]}
      onPress={() => {
        setSelectedAlert(item);
        setShowAlertModal(true);
      }}
    >
      <View style={styles.alertHeader}>
        <Ionicons
          name={getAlertIcon(item.type)}
          size={24}
          color={getAlertColor(item.type, item.priority)}
        />

        <View style={styles.alertContent}>
          <View style={styles.alertTitleRow}>
            <Text style={styles.alertTitle} numberOfLines={1}>
              {item.title}
            </Text>
            {!item.read && <View style={styles.unreadDot} />}
          </View>
          <Text style={styles.alertTime}>{item.time}</Text>
        </View>

        <View style={styles.alertMeta}>
          <View
            style={[
              styles.priorityBadge,
              {
                backgroundColor: getAlertColor(item.type, item.priority),
              },
            ]}
          >
            <Text style={styles.priorityText}>{item.priority}</Text>
          </View>

          <TouchableOpacity
            onPress={() => dismissAlert(item.id)}
            style={styles.dismissButton}
          >
            <Ionicons name="close" size={16} color="#95A5A6" />
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.alertMessage} numberOfLines={2}>
        {item.message}
      </Text>

      <View style={styles.alertFooter}>
        <View
          style={[
            styles.categoryTag,
            {
              backgroundColor: `${getCategoryColor(item.category)}15`,
              borderColor: getCategoryColor(item.category),
            },
          ]}
        >
          <Text
            style={[
              styles.categoryText,
              { color: getCategoryColor(item.category) },
            ]}
          >
            {item.category.toUpperCase()}
          </Text>
        </View>

        <Text style={styles.actionHint}>Tap for actions</Text>
      </View>
    </TouchableOpacity>
  );

  const renderMessage = ({ item }) => (
    <TouchableOpacity
      style={[styles.messageItem, item.unread && styles.unreadMessage]}
    >
      <View style={styles.messageHeader}>
        <View style={styles.senderInfo}>
          <View
            style={[
              styles.senderAvatar,
              {
                backgroundColor:
                  item.senderType === "human" ? "#3498DB" : "#95A5A6",
              },
            ]}
          >
            <Ionicons
              name={item.senderType === "human" ? "person" : "settings"}
              size={16}
              color="white"
            />
          </View>
          <View style={styles.senderDetails}>
            <Text style={styles.messageSender} numberOfLines={1}>
              {item.sender}
            </Text>
            <Text style={styles.messageTime}>{item.time}</Text>
          </View>
        </View>

        <View style={styles.messageStatus}>
          {item.unread && <View style={styles.unreadDot} />}
          <View
            style={[
              styles.priorityIndicator,
              {
                backgroundColor:
                  item.priority === "high"
                    ? "#E74C3C"
                    : item.priority === "medium"
                    ? "#F39C12"
                    : "#27AE60",
              },
            ]}
          />
        </View>
      </View>

      <Text style={styles.messageText} numberOfLines={3}>
        {item.message}
      </Text>

      <View style={styles.messageActions}>
        <TouchableOpacity style={styles.messageActionButton}>
          <Ionicons name="checkmark" size={16} color="#27AE60" />
          <Text style={styles.messageActionText}>Mark Read</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.messageActionButton}>
          <Ionicons name="chatbubble-outline" size={16} color="#3498DB" />
          <Text style={styles.messageActionText}>Reply</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const AlertDetailsModal = () => (
    <Modal visible={showAlertModal} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {selectedAlert && (
            <>
              <View style={styles.modalHeader}>
                <View style={styles.modalHeaderLeft}>
                  <Ionicons
                    name={getAlertIcon(selectedAlert.type)}
                    size={24}
                    color={getAlertColor(
                      selectedAlert.type,
                      selectedAlert.priority
                    )}
                  />
                  <Text style={styles.modalTitle}>{selectedAlert.title}</Text>
                </View>
                <TouchableOpacity onPress={() => setShowAlertModal(false)}>
                  <Ionicons name="close" size={24} color="#7F8C8D" />
                </TouchableOpacity>
              </View>

              <View style={styles.modalBody}>
                <Text style={styles.modalMessage}>{selectedAlert.message}</Text>

                <View style={styles.modalMeta}>
                  <View style={styles.modalMetaItem}>
                    <Text style={styles.modalMetaLabel}>Priority:</Text>
                    <Text
                      style={[
                        styles.modalMetaValue,
                        {
                          color: getAlertColor(
                            selectedAlert.type,
                            selectedAlert.priority
                          ),
                        },
                      ]}
                    >
                      {selectedAlert.priority.toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.modalMetaItem}>
                    <Text style={styles.modalMetaLabel}>Category:</Text>
                    <Text style={styles.modalMetaValue}>
                      {selectedAlert.category.toUpperCase()}
                    </Text>
                  </View>

                  <View style={styles.modalMetaItem}>
                    <Text style={styles.modalMetaLabel}>Time:</Text>
                    <Text style={styles.modalMetaValue}>
                      {selectedAlert.timestamp.toLocaleString()}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.modalActions}>
                {selectedAlert.actions.map((action, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.modalActionButton,
                      index === 0 && styles.primaryActionButton,
                    ]}
                    onPress={() => handleAlertAction(selectedAlert, action)}
                  >
                    <Text
                      style={[
                        styles.modalActionText,
                        index === 0 && styles.primaryActionText,
                      ]}
                    >
                      {action}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );

  const unreadAlertsCount = alerts.filter((alert) => !alert.read).length;
  const unreadMessagesCount = messages.filter((msg) => msg.unread).length;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setScreen("dashboard")}>
          <Ionicons name="arrow-back" size={24} color="#2E7D8F" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Notifications</Text>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="filter" size={20} color="#2E7D8F" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton}>
            <Ionicons name="settings" size={20} color="#2E7D8F" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tab Container */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "alerts" && styles.activeTab]}
          onPress={() => setActiveTab("alerts")}
        >
          <Ionicons
            name="warning"
            size={18}
            color={activeTab === "alerts" ? "#2E7D8F" : "#7F8C8D"}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === "alerts" && styles.activeTabText,
            ]}
          >
            Alerts
          </Text>
          {unreadAlertsCount > 0 && (
            <View style={styles.tabBadge}>
              <Text style={styles.tabBadgeText}>{unreadAlertsCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === "messages" && styles.activeTab]}
          onPress={() => setActiveTab("messages")}
        >
          <Ionicons
            name="chatbubble"
            size={18}
            color={activeTab === "messages" ? "#2E7D8F" : "#7F8C8D"}
          />
          <Text
            style={[
              styles.tabText,
              activeTab === "messages" && styles.activeTabText,
            ]}
          >
            Messages
          </Text>
          {unreadMessagesCount > 0 && (
            <View style={styles.tabBadge}>
              <Text style={styles.tabBadgeText}>{unreadMessagesCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Content */}
      {activeTab === "alerts" ? (
        <FlatList
          data={alerts}
          renderItem={renderAlert}
          keyExtractor={(item) => item.id.toString()}
          style={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id.toString()}
          style={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      )}

      <AlertDetailsModal />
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
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  headerActions: {
    flexDirection: "row",
    gap: 10,
  },
  headerButton: {
    padding: 5,
  },
  tabContainer: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
    gap: 8,
  },
  activeTab: {
    borderBottomColor: "#2E7D8F",
  },
  tabText: {
    fontSize: 16,
    color: "#7F8C8D",
    fontWeight: "500",
  },
  activeTabText: {
    color: "#2E7D8F",
    fontWeight: "600",
  },
  tabBadge: {
    backgroundColor: "#E74C3C",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 5,
  },
  tabBadgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    padding: 20,
    paddingBottom: 40,
  },

  // Alert Styles
  alertItem: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  unreadAlert: {
    borderLeftWidth: 4,
    borderLeftColor: "#2E7D8F",
  },
  alertHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  alertContent: {
    flex: 1,
    marginLeft: 15,
  },
  alertTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
    flex: 1,
  },
  alertTime: {
    fontSize: 12,
    color: "#7F8C8D",
  },
  alertMeta: {
    alignItems: "flex-end",
    gap: 8,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  priorityText: {
    fontSize: 10,
    color: "#FFFFFF",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  dismissButton: {
    padding: 4,
  },
  alertMessage: {
    fontSize: 14,
    color: "#34495E",
    lineHeight: 20,
    marginBottom: 12,
  },
  alertFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: "bold",
  },
  actionHint: {
    fontSize: 12,
    color: "#95A5A6",
    fontStyle: "italic",
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E74C3C",
    marginLeft: 8,
  },

  // Message Styles
  messageItem: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  unreadMessage: {
    borderLeftWidth: 4,
    borderLeftColor: "#2E7D8F",
  },
  messageHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  senderInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  senderAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  senderDetails: {
    flex: 1,
  },
  messageSender: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2E7D8F",
    marginBottom: 2,
  },
  messageTime: {
    fontSize: 12,
    color: "#7F8C8D",
  },
  messageStatus: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  priorityIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  messageText: {
    fontSize: 14,
    color: "#34495E",
    lineHeight: 20,
    marginBottom: 15,
  },
  messageActions: {
    flexDirection: "row",
    gap: 15,
  },
  messageActionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  messageActionText: {
    fontSize: 13,
    color: "#7F8C8D",
    fontWeight: "500",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  modalHeaderLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    gap: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
    flex: 1,
  },
  modalBody: {
    padding: 20,
  },
  modalMessage: {
    fontSize: 16,
    color: "#34495E",
    lineHeight: 24,
    marginBottom: 20,
  },
  modalMeta: {
    backgroundColor: "#F8F9FA",
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  modalMetaItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  modalMetaLabel: {
    fontSize: 14,
    color: "#7F8C8D",
    fontWeight: "500",
  },
  modalMetaValue: {
    fontSize: 14,
    color: "#2C3E50",
    fontWeight: "600",
  },
  modalActions: {
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#E9ECEF",
    gap: 10,
  },
  modalActionButton: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  primaryActionButton: {
    backgroundColor: "#2E7D8F",
    borderColor: "#2E7D8F",
  },
  modalActionText: {
    fontSize: 14,
    color: "#2C3E50",
    fontWeight: "600",
  },
  primaryActionText: {
    color: "#FFFFFF",
  },
});
