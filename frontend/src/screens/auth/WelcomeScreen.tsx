import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { PenTool } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topHalf}>
        <View style={styles.iconContainer}>
          <PenTool color="#fff" size={32} />
        </View>
        <Text style={styles.title}>Household Services{'\n'}at your Doorstep</Text>
        <Text style={styles.subtitle}>Reliable plumbing, electrical, cleaning,{'\n'}and more services.</Text>
      </View>
      
      <View style={styles.bottomHalf}>
        <Text style={styles.getStarted}>Get Started</Text>
        
        <TouchableOpacity 
          style={styles.primaryBtn} 
          onPress={() => navigation.navigate('Login', { role: 'customer' })}
        >
          <Text style={styles.primaryBtnText}>I am a Customer</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.outlineBtn} 
          onPress={() => navigation.navigate('Login', { role: 'vendor' })}
        >
          <Text style={styles.outlineBtnText}>I am a Partner</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2F6BFF' },
  topHalf: { flex: 1, paddingHorizontal: 24, justifyContent: 'center' },
  iconContainer: { width: 64, height: 64, backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#ffffff', marginBottom: 16, lineHeight: 40 },
  subtitle: { fontSize: 16, color: 'rgba(255, 255, 255, 0.9)', lineHeight: 24 },
  bottomHalf: { backgroundColor: '#0B132B', borderTopLeftRadius: 32, borderTopRightRadius: 32, paddingHorizontal: 24, paddingTop: 40, paddingBottom: 60 },
  getStarted: { fontSize: 20, fontWeight: 'bold', color: '#ffffff', textAlign: 'center', marginBottom: 32 },
  primaryBtn: { backgroundColor: '#2F6BFF', paddingVertical: 16, borderRadius: 12, alignItems: 'center', marginBottom: 16 },
  primaryBtnText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  outlineBtn: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#2F6BFF', paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  outlineBtnText: { color: '#2F6BFF', fontSize: 16, fontWeight: '600' },
});
