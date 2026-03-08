import { supabase } from "../../lib/supabase";
import AsyncStorage from "@react-native-async-storage/async-storage";

export class AuthService {
  private static instance: AuthService;

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  // 🔍 Detect email vs phone
  private isPhone(value: string) {
    return /^\+?[1-9]\d{7,14}$/.test(value);
  }

  // ===============================
  // 🔥 SEND OTP (EMAIL + PHONE)
  // ===============================
  async requestOtp(identifier: string): Promise<boolean> {
    try {
      let error;

      if (this.isPhone(identifier)) {
        // 📱 PHONE OTP
        ({ error } = await supabase.auth.signInWithOtp({
          phone: identifier,
        }));
      } else {
        // 📧 EMAIL OTP
        ({ error } = await supabase.auth.signInWithOtp({
          email: identifier,
          options: {
            emailRedirectTo: undefined, // prevents magic link redirect
          },
        }));
      }

      console.log("OTP Request:", { identifier, error });

      if (error) throw error;
      return true;
    } catch (err) {
      console.error("OTP Request Error:", err);
      return false;
    }
  }

  // ===============================
  // 🔐 VERIFY OTP
  // ===============================
  async verifyOtp(identifier: string, otp: string, role: string): Promise<any> {
    try {
      let result;

      if (this.isPhone(identifier)) {
        // 📱 PHONE VERIFY
        result = await supabase.auth.verifyOtp({
          phone: identifier,
          token: otp,
          type: "sms",
        });
      } else {
        // 📧 EMAIL VERIFY
        result = await supabase.auth.verifyOtp({
          email: identifier,
          token: otp,
          type: "email",
        });
      }

      const { data, error } = result;
      if (error) throw error;

      if (data.user) {
        const userData = {
          id: data.user.id,
          email: data.user.email,
          phone: data.user.phone,
          role,
        };

        await AsyncStorage.setItem("user", JSON.stringify(userData));
        return userData;
      }

      return null;
    } catch (error) {
      console.error("OTP Verify Error:", error);
      return null;
    }
  }

  // ===============================
  // 🚪 LOGOUT
  // ===============================
  async logout(): Promise<void> {
    await supabase.auth.signOut();
    await AsyncStorage.removeItem("user");
  }

  // ===============================
  // 🔁 RESTORE SESSION
  // ===============================
  async getSession(): Promise<any> {
    const storedUser = await AsyncStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  }
}
