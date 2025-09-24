// src/services/authService.js - Authentication Service
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { auth, db } from "../../firebase";

class AuthService {
  // Check if truck number is already registered
  async checkTruckNumberExists(truckNumber) {
    try {
      const driversRef = collection(db, "drivers");
      const q = query(
        driversRef,
        where("truckNumber", "==", truckNumber.toUpperCase())
      );
      const querySnapshot = await getDocs(q);
      return !querySnapshot.empty;
    } catch (error) {
      console.error("Error checking truck number:", error);
      throw error;
    }
  }

  // Check if employee ID is already registered
  async checkEmployeeIdExists(employeeId) {
    try {
      const driversRef = collection(db, "drivers");
      const q = query(driversRef, where("employeeId", "==", employeeId));
      const querySnapshot = await getDocs(q);
      return !querySnapshot.empty;
    } catch (error) {
      console.error("Error checking employee ID:", error);
      throw error;
    }
  }

  // Register new driver
  async registerDriver(userData) {
    try {
      const {
        email,
        password,
        employeeId,
        truckNumber,
        fullName,
        phoneNumber,
        department,
      } = userData;

      // Check if truck number already exists
      const truckExists = await this.checkTruckNumberExists(truckNumber);
      if (truckExists) {
        throw new Error("This truck number is already registered");
      }

      // Check if employee ID already exists
      const employeeExists = await this.checkEmployeeIdExists(employeeId);
      if (employeeExists) {
        throw new Error("This employee ID is already registered");
      }

      // Create user account
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = userCredential.user;

      // Save driver profile to Firestore
      const driverData = {
        uid: user.uid,
        email,
        employeeId,
        truckNumber: truckNumber.toUpperCase(),
        fullName,
        phoneNumber,
        department,
        role: "driver",
        status: "active",
        createdAt: new Date(),
        lastLogin: new Date(),
        profileComplete: true,
        // Trip-related fields
        currentTrip: null,
        totalTrips: 0,
        totalDistance: 0,
        lastTripDate: null,
      };

      await setDoc(doc(db, "drivers", user.uid), driverData);

      return {
        user,
        driverData,
      };
    } catch (error) {
      console.error("Registration error:", error);
      throw error;
    }
  }

  // Login driver
  async loginDriver(employeeId, password, truckNumber) {
    try {
      // First, get the email associated with this employee ID
      const driversRef = collection(db, "drivers");
      const q = query(driversRef, where("employeeId", "==", employeeId));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        throw new Error("Employee ID not found");
      }

      let driverData = null;
      let userEmail = null;

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.truckNumber === truckNumber.toUpperCase()) {
          driverData = data;
          userEmail = data.email;
        }
      });

      if (!driverData) {
        throw new Error("Employee ID and Truck Number combination not found");
      }

      if (driverData.status !== "active") {
        throw new Error("Account is deactivated. Please contact admin.");
      }

      // Sign in with email and password
      const userCredential = await signInWithEmailAndPassword(
        auth,
        userEmail,
        password
      );

      // Update last login
      await setDoc(
        doc(db, "drivers", userCredential.user.uid),
        {
          lastLogin: new Date(),
        },
        { merge: true }
      );

      return {
        user: userCredential.user,
        driverData: {
          ...driverData,
          lastLogin: new Date(),
        },
      };
    } catch (error) {
      console.error("Login error:", error);
      throw error;
    }
  }

  // Get current driver data
  async getCurrentDriverData(uid) {
    try {
      const docRef = doc(db, "drivers", uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        throw new Error("Driver data not found");
      }
    } catch (error) {
      console.error("Error getting driver data:", error);
      throw error;
    }
  }

  // Update driver profile
  async updateDriverProfile(uid, updateData) {
    try {
      await setDoc(doc(db, "drivers", uid), updateData, { merge: true });
      return true;
    } catch (error) {
      console.error("Error updating profile:", error);
      throw error;
    }
  }

  // Logout
  async logout() {
    try {
      await signOut(auth);
      return true;
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  }

  // Listen to auth state changes
  onAuthStateChanged(callback) {
    return onAuthStateChanged(auth, callback);
  }

  // Get current user
  getCurrentUser() {
    return auth.currentUser;
  }
}

export default new AuthService();
