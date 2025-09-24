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

export default function DelayReportingForm({ setScreen }) {
  const [delayReason, setDelayReason] = useState("");
  const [description, setDescription] = useState("");
  const [estimatedDelay, setEstimatedDelay] = useState("");
  const [severity, setSeverity] = useState("medium");
  const [location, setLocation] = useState("");
  const [showReasonPicker, setShowReasonPicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const delayReasons = [
    {
      id: "breakdown",
      title: "Vehicle Breakdown",
      icon: "car-outline",
      color: "#E74C3C",
      description: "Mechanical issues, engine problems",
    },
    {
      id: "traffic",
      title: "Traffic Congestion",
      icon: "car-multiple",
      color: "#F39C12",
      description: "Heavy traffic, road blocks",
    },
    {
      id: "weather",
      title: "Weather Conditions",
      icon: "rainy-outline",
      color: "#3498DB",
      description: "Rain, fog, extreme weather",
    },
    {
      id: "construction",
      title: "Road Construction",
      icon: "construct-outline",
      color: "#9B59B6",
      description: "Road work, detours",
    },
    {
      id: "detention",
      title: "Detention at Touch Point",
      icon: "time-outline",
      color: "#E67E22",
      description: "Loading/unloading delays",
    },
    {
      id: "fuel",
      title: "Fuel Issue",
      icon: "car-sport-outline",
      color: "#1ABC9C",
      description: "Refueling, fuel shortage",
    },
    {
      id: "accident",
      title: "Accident/Incident",
      icon: "warning-outline",
      color: "#E74C3C",
      description: "Road accidents, emergency stops",
    },
    {
      id: "others",
      title: "Others",
      icon: "ellipsis-horizontal",
      color: "#95A5A6",
      description: "Other unforeseen circumstances",
    },
  ];

  const severityLevels = [
    { key: "low", label: "Low", color: "#27AE60", description: "< 30 minutes" },
    {
      key: "medium",
      label: "Medium",
      color: "#F39C12",
      description: "30-60 minutes",
    },
    {
      key: "high",
      label: "High",
      color: "#E74C3C",
      description: "> 60 minutes",
    },
  ];

  const handleSubmit = async () => {
    // Validation
    if (!delayReason) {
      Alert.alert("Validation Error", "Please select a reason for delay");
      return;
    }

    if (!estimatedDelay.trim()) {
      Alert.alert("Validation Error", "Please enter estimated delay time");
      return;
    }

    const delayMinutes = parseInt(estimatedDelay);
    if (isNaN(delayMinutes) || delayMinutes <= 0) {
      Alert.alert(
        "Validation Error",
        "Please enter a valid delay time in minutes"
      );
      return;
    }

    if (!location.trim()) {
      Alert.alert("Validation Error", "Please enter your current location");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert(
        "Delay Reported Successfully",
        "Your delay report has been sent to the control center. Schedule adjustments will be made automatically.",
        [
          {
            text: "OK",
            onPress: () => {
              // Reset form
              setDelayReason("");
              setDescription("");
              setEstimatedDelay("");
              setSeverity("medium");
              setLocation("");
              setScreen("dashboard");
            },
          },
        ]
      );
    }, 2000);
  };

  const getSelectedReason = () => {
    return delayReasons.find((reason) => reason.id === delayReason);
  };

  const ReasonPickerModal = () => (
    <Modal visible={showReasonPicker} transparent animationType="slide">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Delay Reason</Text>
            <TouchableOpacity onPress={() => setShowReasonPicker(false)}>
              <Ionicons name="close" size={24} color="#7F8C8D" />
            </TouchableOpacity>
          </View>

          <FlatList
            data={delayReasons}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.reasonItem}
                onPress={() => {
                  setDelayReason(item.id);
                  setShowReasonPicker(false);
                }}
              >
                <View
                  style={[
                    styles.reasonIcon,
                    { backgroundColor: `${item.color}15` },
                  ]}
                >
                  <MaterialIcons
                    name={item.icon}
                    size={24}
                    color={item.color}
                  />
                </View>

                <View style={styles.reasonContent}>
                  <Text style={styles.reasonTitle}>{item.title}</Text>
                  <Text style={styles.reasonDescription}>
                    {item.description}
                  </Text>
                </View>

                {delayReason === item.id && (
                  <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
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
        <Text style={styles.headerTitle}>Report Delay</Text>
        <TouchableOpacity
          onPress={() =>
            Alert.alert("Emergency", "Call emergency support: +91-XXXXXXXXX")
          }
        >
          <Ionicons name="call" size={24} color="#E74C3C" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Alert Box */}
        <View style={styles.alertBox}>
          <Ionicons name="warning" size={24} color="#E74C3C" />
          <View style={styles.alertTextContainer}>
            <Text style={styles.alertTitle}>Report Immediately</Text>
            <Text style={styles.alertText}>
              Report any delays immediately for real-time schedule adjustment
              and customer notifications
            </Text>
          </View>
        </View>

        {/* Form Section */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Delay Information</Text>

          {/* Delay Reason */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Reason for Delay *</Text>
            <TouchableOpacity
              style={styles.reasonSelector}
              onPress={() => setShowReasonPicker(true)}
            >
              {getSelectedReason() ? (
                <View style={styles.selectedReasonContent}>
                  <View
                    style={[
                      styles.selectedReasonIcon,
                      { backgroundColor: `${getSelectedReason().color}15` },
                    ]}
                  >
                    <MaterialIcons
                      name={getSelectedReason().icon}
                      size={20}
                      color={getSelectedReason().color}
                    />
                  </View>
                  <Text style={styles.selectedReasonText}>
                    {getSelectedReason().title}
                  </Text>
                </View>
              ) : (
                <Text style={styles.placeholderText}>
                  Select reason for delay
                </Text>
              )}
              <Ionicons name="chevron-down" size={20} color="#7F8C8D" />
            </TouchableOpacity>
          </View>

          {/* Current Location */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Current Location *</Text>
            <View style={styles.locationInputContainer}>
              <Ionicons
                name="location-outline"
                size={20}
                color="#2E7D8F"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.locationInput}
                placeholder="Enter current location or nearest landmark"
                value={location}
                onChangeText={setLocation}
              />
              <TouchableOpacity style={styles.gpsButton}>
                <Ionicons name="navigate" size={16} color="#2E7D8F" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Estimated Delay */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Estimated Delay (minutes) *</Text>
            <View style={styles.delayInputContainer}>
              <TextInput
                style={styles.delayInput}
                placeholder="Enter delay in minutes"
                value={estimatedDelay}
                onChangeText={setEstimatedDelay}
                keyboardType="numeric"
              />
              <Text style={styles.delayUnit}>min</Text>
            </View>
          </View>

          {/* Severity Level */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Severity Level</Text>
            <View style={styles.severityContainer}>
              {severityLevels.map((level) => (
                <TouchableOpacity
                  key={level.key}
                  style={[
                    styles.severityOption,
                    severity === level.key && styles.severityOptionActive,
                    { borderColor: level.color },
                  ]}
                  onPress={() => setSeverity(level.key)}
                >
                  <View
                    style={[
                      styles.severityIndicator,
                      { backgroundColor: level.color },
                    ]}
                  />
                  <View style={styles.severityContent}>
                    <Text
                      style={[
                        styles.severityLabel,
                        severity === level.key && { color: level.color },
                      ]}
                    >
                      {level.label}
                    </Text>
                    <Text style={styles.severityDescription}>
                      {level.description}
                    </Text>
                  </View>
                  {severity === level.key && (
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={level.color}
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Additional Description */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Additional Details</Text>
            <TextInput
              style={styles.descriptionInput}
              placeholder="Provide additional details about the delay..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity
            style={[
              styles.submitButton,
              isSubmitting && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Ionicons name="send" size={20} color="white" />
            <Text style={styles.submitButtonText}>
              {isSubmitting ? "REPORTING..." : "REPORT DELAY"}
            </Text>
          </TouchableOpacity>

          {/* Emergency Contact */}
          <View style={styles.emergencySection}>
            <Text style={styles.emergencyTitle}>Need Immediate Help?</Text>
            <TouchableOpacity style={styles.emergencyButton}>
              <Ionicons name="call" size={20} color="#E74C3C" />
              <Text style={styles.emergencyButtonText}>
                Call Control Center
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      <ReasonPickerModal />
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
  alertBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFF5F5",
    margin: 20,
    padding: 15,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#E74C3C",
  },
  alertTextContainer: {
    flex: 1,
    marginLeft: 15,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#C53030",
    marginBottom: 4,
  },
  alertText: {
    fontSize: 13,
    color: "#C53030",
    lineHeight: 18,
  },
  formSection: {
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
    marginBottom: 25,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 10,
  },
  reasonSelector: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9ECEF",
    borderRadius: 12,
    padding: 15,
    backgroundColor: "#FAFAFA",
  },
  selectedReasonContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  selectedReasonIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  selectedReasonText: {
    fontSize: 16,
    color: "#2C3E50",
    fontWeight: "500",
  },
  placeholderText: {
    fontSize: 16,
    color: "#95A5A6",
  },
  locationInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9ECEF",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  inputIcon: {
    marginLeft: 15,
  },
  locationInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: "#2C3E50",
  },
  gpsButton: {
    padding: 15,
    borderLeftWidth: 1,
    borderLeftColor: "#E9ECEF",
  },
  delayInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E9ECEF",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
  },
  delayInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: "#2C3E50",
  },
  delayUnit: {
    paddingRight: 15,
    fontSize: 16,
    color: "#7F8C8D",
    fontWeight: "500",
  },
  severityContainer: {
    gap: 12,
  },
  severityOption: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderWidth: 2,
    borderRadius: 12,
    backgroundColor: "#FAFAFA",
  },
  severityOptionActive: {
    backgroundColor: "#F8F9FA",
    borderWidth: 2,
  },
  severityIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 15,
  },
  severityContent: {
    flex: 1,
  },
  severityLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 2,
  },
  severityDescription: {
    fontSize: 13,
    color: "#7F8C8D",
  },
  descriptionInput: {
    borderWidth: 1,
    borderColor: "#E9ECEF",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
    minHeight: 100,
    textAlignVertical: "top",
  },
  submitButton: {
    backgroundColor: "#E74C3C",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    gap: 10,
    shadowColor: "#E74C3C",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  emergencySection: {
    marginTop: 30,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#E9ECEF",
    alignItems: "center",
  },
  emergencyTitle: {
    fontSize: 14,
    color: "#7F8C8D",
    marginBottom: 10,
  },
  emergencyButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF5F5",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#FEB2B2",
    gap: 8,
  },
  emergencyButtonText: {
    color: "#E74C3C",
    fontSize: 14,
    fontWeight: "600",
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
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2C3E50",
  },
  reasonItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#F8F9FA",
  },
  reasonIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  reasonContent: {
    flex: 1,
  },
  reasonTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 4,
  },
  reasonDescription: {
    fontSize: 13,
    color: "#7F8C8D",
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 40,
  },
});
