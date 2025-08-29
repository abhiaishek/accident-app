import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function IncidentCard({ item, onView }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.ticketNumber}</Text>
      <View style={styles.row}><Text style={styles.label}>Employee ID:</Text><Text>{item.employeeId}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Name:</Text><Text>{item.name}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Emirates ID:</Text><Text>{item.emiratesId}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Type:</Text><Text>{item.incidentType}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Date:</Text><Text>{item.date?.slice(0,10)}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Time:</Text><Text>{item.time?.slice(11,16)}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Location:</Text><Text style={{ flex: 1 }}>{item.location}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Org Unit:</Text><Text>{item.orgUnitCode}</Text></View>
      <View style={styles.row}><Text style={styles.label}>Sponsor Co.:</Text><Text>{item.sponsorCompanyCode}</Text></View>
      <View style={{ height: 8 }} />
      <Pressable onPress={onView} style={styles.btn}><Text style={{ color: 'white', fontWeight: '600' }}>View</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: 'white', padding: 12, borderRadius: 12, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  title: { fontWeight: '700', fontSize: 16, marginBottom: 6 },
  row: { flexDirection: 'row', gap: 8, marginBottom: 2, alignItems: 'center' },
  label: { fontWeight: '600', width: 120 },
  btn: { backgroundColor: '#2563eb', padding: 10, borderRadius: 8, alignItems: 'center' },
});
