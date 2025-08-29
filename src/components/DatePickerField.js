import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';

export default function DatePickerField({ label, value, onChange, mode='date', error }) {
  const [open, setOpen] = useState(false);
  const d = value ? new Date(value) : new Date();

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <Pressable style={styles.field} onPress={() => setOpen(true)}>
        <Text>{value ? (mode === 'date' ? format(new Date(value), 'yyyy-MM-dd') : format(new Date(value), 'HH:mm')) : 'Select'}</Text>
      </Pressable>
      {open && (
        <DateTimePicker
          value={d}
          mode={mode}
          is24Hour={true}
          display="default"
          onChange={(event, selectedDate) => {
            setOpen(false);
            if (selectedDate) onChange(selectedDate.toISOString());
          }}
        />
      )}
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  label: { fontWeight: '600', marginBottom: 6 },
  field: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, backgroundColor: 'white' },
  error: { color: 'crimson', marginTop: 4 },
});
