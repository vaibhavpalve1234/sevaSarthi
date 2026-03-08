import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { AuthContext } from '../../context/AuthContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Otp'>;
  route: RouteProp<RootStackParamList, 'Otp'>;
};

export default function OtpScreen({ route, navigation }: Props) {
  const { phone, role } = route.params;
  const [otp, setOtp] = useState('');
  const { verifyOtp, requestOtp } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleVerify = async () => {
    if (!otp) return;
    setLoading(true);
    await verifyOtp(phone, otp, role);
    setLoading(false);
  };

  const handleResend = async () => {
    if (timer > 0) return;
    setLoading(true);
    const success = await requestOtp(phone);
    setLoading(false);
    if (success) {
      setTimer(60);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.content}>
        
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <ChevronLeft color="#fff" size={24} />
        </TouchableOpacity>

        <Text style={styles.title}>Verify Mobile Number</Text>
        <Text style={styles.subtitle}>Enter the code sent to {phone}</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="------"
            placeholderTextColor="#64748b"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
            textAlign="center"
          />
        </View>

        <View style={styles.resendContainer}>
          <Text style={styles.resendText}>Didn't receive the code? </Text>
          <TouchableOpacity onPress={handleResend} disabled={timer > 0 || loading}>
            <Text style={[styles.resendLink, timer > 0 && styles.resendDisabled]}>
              {timer > 0 ? `Resend in ${timer}s` : 'Resend Code'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.spacer} />

        <TouchableOpacity style={styles.primaryBtn} onPress={handleVerify} disabled={loading || otp.length < 6}>
          <Text style={styles.primaryBtnText}>{loading ? 'Verifying...' : 'Verify & Login'}</Text>
        </TouchableOpacity>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  content: { flex: 1, padding: 24 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1E293B', justifyContent: 'center', alignItems: 'center', marginBottom: 32, marginTop: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#ffffff', marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#94A3B8', marginBottom: 40 },
  inputContainer: { borderWidth: 1, borderColor: '#334155', borderRadius: 12, paddingHorizontal: 16, height: 56, justifyContent: 'center' },
  input: { color: '#ffffff', fontSize: 24, letterSpacing: 8 },
  resendContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  resendText: { color: '#94A3B8', fontSize: 14 },
  resendLink: { color: '#2F6BFF', fontSize: 14, fontWeight: 'bold' },
  resendDisabled: { color: '#64748b' },
  spacer: { flex: 1 },
  primaryBtn: { backgroundColor: '#2F6BFF', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  primaryBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});
