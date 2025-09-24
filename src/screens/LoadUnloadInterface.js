import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
  FlatList,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

export default function LoadUnloadInterface({ setScreen }) {
  const [selectedAction, setSelectedAction] = useState("load");
  const [weight, setWeight] = useState("");
  const [itemType, setItemType] = useState("parcels");
  const [destination, setDestination] = useState("");
  const [notes, setNotes] = useState("");
  const [showItemPicker, setShowItemPicker] = useState(false);
  const [showDestinationPicker, setShowDestinationPicker] = useState(false);

  const currentLoad = {
    totalCapacity: 10000,
    currentWeight: 8200,
    availableCapacity: 1800,
    utilizationPercent: 82,
  };

  const itemTypes = [
    { key: "parcels", label: "Parcels", icon: "cube-outline" },
    { key: "mail", label: "Mail", icon: "mail-outline" },
    { key: "documents", label: "Documents", icon: "document-outline" },
    { key: "express", label: "Express Items", icon: "flash-outline" },
  ];

  const destinations = [
    "Ajmer Sorting Office",
    "Jaipur Main Office",
    "Local Distribution",
    "Transit Hub",
    "Regional Center",
  ];

  const [loadHistory, setLoadHistory] = useState([
    {
      id: 1,
      action: "load",
      weight: 1500,
      itemType: "parcels",
      time: "10:30 AM",
      location: "Udaipur",
      status: "completed",
    },
    {
      id: 2,
      action: "unload",
      weight: 800,
      itemType: "mail",
      time: "12:15 PM",
      location: "Udaipur",
      status: "completed",
    },
  ]);

  const handleSubmit = () => {
    if (!weight.trim()) {
      Alert.alert("Validation Error", "Please enter the weight");
      return;
    }

    const weightNum = parseFloat(weight);
    if (isNaN(weightNum) || weightNum <= 0) {
      Alert.alert("Validation Error", "Please enter a valid weight");
      return;
    }

    if (
      selectedAction === "load" &&
      weightNum > currentLoad.availableCapacity
    ) {
      Alert.alert(
        "Capacity Exceeded",
        `Available capacity is only ${currentLoad.availableCapacity} kg. Cannot load ${weightNum} kg.`
      );
      return;
    }

    // Add to history
    const newEntry = {
      id: Date.now(),
      action: selectedAction,
      weight: weightNum,
      itemType,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      location: "Current Location",
      status: "pending",
    };

    setLoadHistory([newEntry, ...loadHistory]);

    Alert.alert(
      "Success",
      `${
        selectedAction.charAt(0).toUpperCase() + selectedAction.slice(1)
      } operation recorded successfully`,
      [
        {
          text: "OK",
          onPress: () => {
            setWeight("");
            setNotes("");
          },
        },
      ]
    );
  };

  const calculateNewCapacity = () => {
    if (!weight || isNaN(parseFloat(weight))) return currentLoad;

    const weightNum = parseFloat(weight);
    let newWeight = currentLoad.currentWeight;

    if (selectedAction === "load") {
      newWeight += weightNum;
    } else {
      newWeight = Math.max(0, newWeight - weightNum);
    }

    return {
      ...currentLoad,
      currentWeight: Math.min(newWeight, currentLoad.totalCapacity),
      availableCapacity: Math.max(0, currentLoad.totalCapacity - newWeight),
      utilizationPercent: Math.round(
        (newWeight / currentLoad.totalCapacity) * 100
      ),
    };
  };

  const previewCapacity = calculateNewCapacity();

  const ItemPickerModal = () => (
    <Modal visible={showItemPicker} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Item Type</Text>
            <TouchableOpacity onPress={() => setShowItemPicker(false)}>
              <Ionicons name="close" size={24} color="#7F8C8D" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={itemTypes}
            keyExtractor={(item) => item.key}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.pickerItem}
                onPress={() => {
                  setItemType(item.key);
                  setShowItemPicker(false);
                }}
              >
                <Ionicons name={item.icon} size={24} color="#2E7D8F" />
                <Text style={styles.pickerItemText}>{item.label}</Text>
                {itemType === item.key && (
                  <Ionicons name="checkmark" size={24} color="#27AE60" />
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  const DestinationPickerModal = () => (
    <Modal visible={showDestinationPicker} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Destination</Text>
            <TouchableOpacity onPress={() => setShowDestinationPicker(false)}>
              <Ionicons name="close" size={24} color="#7F8C8D" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={destinations}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.pickerItem}
                onPress={() => {
                  setDestination(item);
                  setShowDestinationPicker(false);
                }}
              >
                <Ionicons name="location-outline" size={24} color="#2E7D8F" />
                <Text style={styles.pickerItemText}>{item}</Text>
                {destination === item && (
                  <Ionicons name="checkmark" size={24} color="#27AE60" />
                )}
              </TouchableOpacity>
            )}
          />
        </View>
      </View>
    </Modal>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setScreen("dashboard")}>
          <Ionicons name="arrow-back" size={24} color="#2E7D8F" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Load/Unload Management</Text>
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Help", "Load/Unload operation guidelines...")
          }
        >
          <Ionicons name="help-circle-outline" size={24} color="#2E7D8F" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Current Capacity Status */}
        <View style={styles.capacityCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Current Capacity Status</Text>
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor:
                    currentLoad.utilizationPercent > 90
                      ? "#E74C3C"
                      : currentLoad.utilizationPercent > 70
                      ? "#F39C12"
                      : "#27AE60",
                },
              ]}
            >
              <Text style={styles.statusText}>
                {currentLoad.utilizationPercent > 90
                  ? "FULL"
                  : currentLoad.utilizationPercent > 70
                  ? "HIGH"
                  : "OK"}
              </Text>
            </View>
          </View>

          <View style={styles.capacityInfo}>
            <View style={styles.capacityItem}>
              <Text style={styles.capacityLabel}>Current Load</Text>
              <Text style={styles.capacityValue}>
                {currentLoad.currentWeight} kg
              </Text>
            </View>
            <View style={styles.capacityItem}>
              <Text style={styles.capacityLabel}>Available</Text>
              <Text style={styles.capacityValue}>
                {currentLoad.availableCapacity} kg
              </Text>
            </View>
            <View style={styles.capacityItem}>
              <Text style={styles.capacityLabel}>Utilization</Text>
              <Text style={styles.capacityValue}>
                {currentLoad.utilizationPercent}%
              </Text>
            </View>
          </View>

          <View style={styles.capacityBarContainer}>
            <View style={styles.capacityBar}>
              <View
                style={[
                  styles.capacityFill,
                  {
                    width: `${currentLoad.utilizationPercent}%`,
                    backgroundColor:
                      currentLoad.utilizationPercent > 90
                        ? "#E74C3C"
                        : currentLoad.utilizationPercent > 70
                        ? "#F39C12"
                        : "#2E7D8F",
                  },
                ]}
              />
            </View>
            <Text style={styles.capacityText}>
              {currentLoad.currentWeight} / {currentLoad.totalCapacity} kg
            </Text>
          </View>
        </View>

        {/* Action Selector */}
        <View style={styles.actionSelector}>
          <TouchableOpacity
            style={[
              styles.selectorButton,
              selectedAction === "load" && styles.selectorButtonActive,
            ]}
            onPress={() => setSelectedAction("load")}
          >
            <Ionicons
              name="add-circle"
              size={20}
              color={selectedAction === "load" ? "white" : "#7F8C8D"}
            />
            <Text
              style={[
                styles.selectorButtonText,
                selectedAction === "load" && styles.selectorButtonTextActive,
              ]}
            >
              LOAD
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.selectorButton,
              selectedAction === "unload" && styles.selectorButtonActive,
            ]}
            onPress={() => setSelectedAction("unload")}
          >
            <Ionicons
              name="remove-circle"
              size={20}
              color={selectedAction === "unload" ? "white" : "#7F8C8D"}
            />
            <Text
              style={[
                styles.selectorButtonText,
                selectedAction === "unload" && styles.selectorButtonTextActive,
              ]}
            >
              UNLOAD
            </Text>
          </TouchableOpacity>
        </View>

        {/* Input Form */}
        <View style={styles.inputSection}>
          <Text style={styles.sectionTitle}>
            {selectedAction === "load" ? "Load" : "Unload"} Details
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Item Type *</Text>
            <TouchableOpacity
              style={styles.pickerButton}
              onPress={() => setShowItemPicker(true)}
            >
              <View style={styles.pickerContent}>
                <Ionicons
                  name={
                    itemTypes.find((item) => item.key === itemType)?.icon ||
                    "cube-outline"
                  }
                  size={20}
                  color="#2E7D8F"
                />
                <Text style={styles.pickerText}>
                  {itemTypes.find((item) => item.key === itemType)?.label ||
                    "Select Item Type"}
                </Text>
              </View>
              <Ionicons name="chevron-down" size={20} color="#7F8C8D" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Weight (kg) *</Text>
            <View style={styles.weightInputContainer}>
              <TextInput
                style={styles.weightInput}
                placeholder="Enter weight"
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
              />
              <Text style={styles.weightUnit}>kg</Text>
            </View>
          </View>

          {selectedAction === "load" && (
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Destination</Text>
              <TouchableOpacity
                style={styles.pickerButton}
                onPress={() => setShowDestinationPicker(true)}
              >
                <View style={styles.pickerContent}>
                  <Ionicons name="location-outline" size={20} color="#2E7D8F" />
                  <Text style={styles.pickerText}>
                    {destination || "Select Destination"}
                  </Text>
                </View>
                <Ionicons name="chevron-down" size={20} color="#7F8C8D" />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Notes (Optional)</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Add any additional notes..."
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          {/* Capacity Preview */}
          {weight && !isNaN(parseFloat(weight)) && (
            <View style={styles.previewSection}>
              <Text style={styles.previewTitle}>After {selectedAction}:</Text>
              <View style={styles.previewRow}>
                <Text style={styles.previewLabel}>New Weight:</Text>
                <Text
                  style={[
                    styles.previewValue,
                    {
                      color:
                        previewCapacity.utilizationPercent > 90
                          ? "#E74C3C"
                          : "#2E7D8F",
                    },
                  ]}
                >
                  {previewCapacity.currentWeight} kg (
                  {previewCapacity.utilizationPercent}%)
                </Text>
              </View>
              <View style={styles.previewBar}>
                <View
                  style={[
                    styles.previewFill,
                    {
                      width: `${Math.min(
                        100,
                        previewCapacity.utilizationPercent
                      )}%`,
                      backgroundColor:
                        previewCapacity.utilizationPercent > 90
                          ? "#E74C3C"
                          : "#27AE60",
                    },
                  ]}
                />
              </View>
            </View>
          )}

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <MaterialIcons name="save" size={20} color="white" />
            <Text style={styles.submitButtonText}>
              RECORD {selectedAction.toUpperCase()}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <View style={styles.historySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {loadHistory.map((item) => (
            <View key={item.id} style={styles.historyItem}>
              <View style={styles.historyIcon}>
                <Ionicons
                  name={item.action === "load" ? "add-circle" : "remove-circle"}
                  size={24}
                  color={item.action === "load" ? "#27AE60" : "#E74C3C"}
                />
              </View>

              <View style={styles.historyContent}>
                <View style={styles.historyHeader}>
                  <Text style={styles.historyAction}>
                    {item.action.toUpperCase()} - {item.weight} kg
                  </Text>
                  <Text style={styles.historyTime}>{item.time}</Text>
                </View>
                <Text style={styles.historyDetails}>
                  {itemTypes.find((type) => type.key === item.itemType)?.label}{" "}
                  at {item.location}
                </Text>
              </View>

              <View
                style={[
                  styles.historyStatus,
                  {
                    backgroundColor:
                      item.status === "completed" ? "#D5EDDA" : "#FFF3CD",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.historyStatusText,
                    {
                      color:
                        item.status === "completed" ? "#155724" : "#856404",
                    },
                  ]}
                >
                  {item.status.toUpperCase()}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      <ItemPickerModal />
      <DestinationPickerModal />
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
  scrollContainer: {
    flex: 1,
  },
  capacityCard: {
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
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  capacityInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  capacityItem: {
    alignItems: "center",
  },
  capacityLabel: {
    fontSize: 12,
    color: "#7F8C8D",
    marginBottom: 5,
  },
  capacityValue: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E7D8F",
  },
  capacityBarContainer: {
    marginTop: 10,
  },
  capacityBar: {
    height: 12,
    backgroundColor: "#E9ECEF",
    borderRadius: 6,
    overflow: "hidden",
  },
  capacityFill: {
    height: "100%",
    borderRadius: 6,
  },
  capacityText: {
    fontSize: 12,
    color: "#7F8C8D",
    textAlign: "center",
    marginTop: 8,
  },
  actionSelector: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectorButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 10,
    gap: 8,
  },
  selectorButtonActive: {
    backgroundColor: "#2E7D8F",
  },
  selectorButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#7F8C8D",
  },
  selectorButtonTextActive: {
    color: "#FFFFFF",
  },
  inputSection: {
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 8,
  },
  pickerButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9ECEF",
    borderRadius: 10,
    padding: 15,
    backgroundColor: "#FFFFFF",
  },
  pickerContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  pickerText: {
    fontSize: 16,
    color: "#2C3E50",
  },
  weightInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9ECEF",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
  },
  weightInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: "#2C3E50",
  },
  weightUnit: {
    paddingRight: 15,
    fontSize: 16,
    color: "#7F8C8D",
    fontWeight: "500",
  },
  notesInput: {
    borderWidth: 1,
    borderColor: "#E9ECEF",
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    minHeight: 80,
  },
  previewSection: {
    backgroundColor: "#F8F9FA",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E9ECEF",
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 10,
  },
  previewRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  previewLabel: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  previewValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  previewBar: {
    height: 6,
    backgroundColor: "#E9ECEF",
    borderRadius: 3,
    overflow: "hidden",
  },
  previewFill: {
    height: "100%",
  },
  submitButton: {
    backgroundColor: "#27AE60",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  historySection: {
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
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  viewAllText: {
    fontSize: 14,
    color: "#2E7D8F",
    fontWeight: "600",
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F9FA",
  },
  historyIcon: {
    marginRight: 15,
  },
  historyContent: {
    flex: 1,
  },
  historyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  historyAction: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2C3E50",
  },
  historyTime: {
    fontSize: 12,
    color: "#7F8C8D",
  },
  historyDetails: {
    fontSize: 13,
    color: "#7F8C8D",
  },
  historyStatus: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 10,
  },
  historyStatusText: {
    fontSize: 10,
    fontWeight: "bold",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E9ECEF",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  pickerItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F9FA",
    gap: 15,
  },
  pickerItemText: {
    flex: 1,
    fontSize: 16,
    color: "#2C3E50",
  },
  bottomSpacing: {
    height: 40,
  },
});
