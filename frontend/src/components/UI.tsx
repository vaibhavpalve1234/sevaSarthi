import React from 'react';
import { TouchableOpacity, Text, View, TextInput, StyleSheet, TextInputProps, TouchableOpacityProps, ViewStyle } from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'danger' | 'success' | 'outline';
  style?: ViewStyle;
}

export const Button = ({ title, onPress, variant = 'primary', style, disabled, ...props }: ButtonProps) => (
  <TouchableOpacity 
    style={[
      styles.button, 
      variant === 'danger' && styles.buttonDanger, 
      variant === 'success' && styles.buttonSuccess,
      variant === 'outline' && styles.buttonOutline,
      disabled && styles.buttonDisabled,
      style
    ]} 
    onPress={onPress}
    disabled={disabled}
    {...props}
  >
    <Text style={[
      styles.buttonText,
      variant === 'outline' && styles.buttonOutlineText
    ]}>{title}</Text>
  </TouchableOpacity>
);

export const Card = ({ children, style }: { children: React.ReactNode, style?: ViewStyle }) => (
  <View style={[styles.card, style]}>{children}</View>
);

export const Input = (props: TextInputProps) => (
  <TextInput style={[styles.input, props.style]} placeholderTextColor="#64748b" {...props} />
);

const styles = StyleSheet.create({
  button: { backgroundColor: '#2F6BFF', padding: 16, borderRadius: 12, alignItems: 'center' },
  buttonDanger: { backgroundColor: '#ef4444' },
  buttonSuccess: { backgroundColor: '#10B981' },
  buttonOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#2F6BFF' },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  buttonOutlineText: { color: '#2F6BFF' },
  card: { backgroundColor: '#1E293B', borderRadius: 16, padding: 16, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  input: { backgroundColor: '#1E293B', borderWidth: 1, borderColor: '#334155', borderRadius: 12, padding: 16, marginBottom: 16, fontSize: 16, color: '#ffffff' },
});
