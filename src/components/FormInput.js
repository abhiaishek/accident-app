import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

export default function FormInput({ label, error, multiline=false, ...props }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multiline]}
        multiline={multiline}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, backgroundColor: 'white'
  },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  error: { color: 'crimson', marginTop: 4 }
});
