import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

// If you don't want an extra dependency, you can swap this with a basic TextInput.
// For richer UI, install: npm install @react-native-picker/picker && add to app.json plugins if needed.
// To simplify, we keep this as an instructive example; Expo will inline polyfill or you can replace it.

export default function Select({ label, selectedValue, onValueChange, items = [], error }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.pickerWrapper}>
        <Picker selectedValue={selectedValue} onValueChange={onValueChange}>
          {items.map((it) => (
            <Picker.Item key={it.value} label={it.label} value={it.value} />
          ))}
        </Picker>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 6 },
  pickerWrapper: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, overflow: 'hidden', backgroundColor: 'white' },
  error: { color: 'crimson', marginTop: 4 },
});
