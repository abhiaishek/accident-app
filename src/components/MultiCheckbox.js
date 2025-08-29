import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Checkbox from 'expo-checkbox';

export default function MultiCheckbox({ label, options = [], values = [], onChange, error }) {
  const toggle = (val) => {
    const exists = values.includes(val);
    if (exists) onChange(values.filter((v) => v !== val));
    else onChange([...values, val]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      {options.map((opt) => (
        <View key={opt} style={styles.row}>
          <Checkbox value={values.includes(opt)} onValueChange={() => toggle(opt)} />
          <Text style={styles.optText}>{opt}</Text>
        </View>
      ))}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  optText: { marginLeft: 8 },
  error: { color: 'crimson', marginTop: 4 },
});
