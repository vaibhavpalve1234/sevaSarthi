import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { AuthContext } from '../../context/AuthContext';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

type RootStackParamList = {
  Login: { role: string };
  Otp: { identifier: string; role: string };
};

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
  route: RouteProp<RootStackParamList, 'Login'>;
};

export default function LoginScreen({ route, navigation }: Props) {
  const { role } = route.params;
  const { requestOtp } = useContext(AuthContext);

  const [identifier, setIdentifier] = useState('');
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleGetCode = async () => {
    if (!identifier || timer > 0) return;

    setLoading(true);

    let formatted = identifier.trim();

    const isPhone = /^\d{10}$/.test(formatted);
    if (isPhone) {
      formatted = `+91${formatted}`;
    }

    const success = await requestOtp(formatted);
    setLoading(false);

    if (success) {
      setTimer(60);
      navigation.navigate('Otp', {
        identifier: formatted,
        role,
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <ChevronLeft color="#fff" size={24} />
        </TouchableOpacity>

        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>
          Enter phone number or email
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Phone or Email"
            placeholderTextColor="#64748b"
            autoCapitalize="none"
            value={identifier}
            onChangeText={setIdentifier}
            maxLength={/^\d+$/.test(identifier) ? 10 : undefined}          />
        </View>

        <View style={{ flex: 1 }} />

        <TouchableOpacity
          style={[styles.primaryBtn, timer > 0 && styles.disabledBtn]}
          onPress={handleGetCode}
          disabled={loading || identifier.length < 5 || timer > 0}
        >
          <Text style={styles.primaryBtnText}>
            {loading
              ? 'Sending...'
              : timer > 0
              ? `Resend in ${timer}s`
              : 'Get Verification Code'}
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  content: { flex: 1, padding: 24 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94A3B8',
    marginBottom: 40,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    justifyContent: 'center',
  },
  input: { color: '#fff', fontSize: 16 },
  primaryBtn: {
    backgroundColor: '#2F6BFF',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledBtn: {
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
  },
  primaryBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});