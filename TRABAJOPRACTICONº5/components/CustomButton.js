import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const VARIANTS = {
  primary:   { bg: '#06090f', disabledBg: '#93c5fd', text: '#fff' },
  secondary: { bg: '#e2e8f0', disabledBg: '#f1f5f9', text: '#1e293b' },
  danger:    { bg: '#dc2626', disabledBg: '#fca5a5', text: '#fff' },
};

export default function CustomButton({
  title,
  onPress,
  disabled = false,
  variant = 'primary',
  style,
}) {
  const colors = VARIANTS[variant] ?? VARIANTS.primary;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: disabled ? colors.disabledBg : colors.bg },
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: colors.text }]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
