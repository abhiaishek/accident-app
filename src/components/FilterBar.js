import React, { useState } from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';

export default function FilterBar({ onApply }) {
  const [employeeId, setEmployeeId] = useState('');
  const [emiratesId, setEmiratesId] = useState('');
  const [orgUnitCode, setOrgUnitCode] = useState('');
  const [sponsorCompanyCode, setSponsorCompanyCode] = useState('');

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Employee ID" value={employeeId} onChangeText={setEmployeeId} />
      <TextInput style={styles.input} placeholder="Emirates ID" value={emiratesId} onChangeText={setEmiratesId} />
      <TextInput style={styles.input} placeholder="Org Unit Code" value={orgUnitCode} onChangeText={setOrgUnitCode} />
      <TextInput style={styles.input} placeholder="Sponsor Company Code" value={sponsorCompanyCode} onChangeText={setSponsorCompanyCode} />
      <Pressable onPress={() => onApply({ employeeId, emiratesId, orgUnitCode, sponsorCompanyCode })} style={styles.btn}>
        <Text style={styles.btnText}>Apply Filters</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10, backgroundColor: 'white', borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 8, marginBottom: 8 },
  btn: { backgroundColor: '#2563eb', padding: 10, borderRadius: 8, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: '600' },
});
