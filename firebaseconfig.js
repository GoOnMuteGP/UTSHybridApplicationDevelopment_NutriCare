import { initializeApp, getApp, getApps } from "firebase/app";
import {
    initializeAuth,
    getAuth,
    getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
    apiKey: "AIzaSyDyb_ckU-MeI0Cs4HANUyWCqbTQ8IgmvHo",
    authDomain: "hybridaplicationdevelopment.firebaseapp.com",
    projectId: "hybridaplicationdevelopment",
    storageBucket: "hybridaplicationdevelopment.firebasestorage.app",
    messagingSenderId: "419386633036",
    appId: "1:419386633036:web:6d4d14e30888239cc27de9",
    measurementId: "G-LHW6R7Q77J",
};

const app = getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp();

/** @type {import("firebase/auth").Auth} */
let auth;

try {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
    });
} catch (error) {
    auth = getAuth(app);
}

export { auth };
export default app;