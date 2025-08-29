import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';

export default function IncidentDetailScreen({ route }) {
  const { incident } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{incident.ticketNumber}</Text>

      {[
        ['Employee ID', incident.employeeId],
        ['Name', incident.name],
        ['Emirates ID', incident.emiratesId],
        ['Incident Type', incident.incidentType],
        ['Date', incident.date?.slice(0,10)],
        ['Time', incident.time?.slice(11,16)],
        ['Location', incident.location],
        ['Organizational Unit (Code)', incident.orgUnitCode],
        ['Organizational Unit (Name)', incident.orgUnitName],
        ['Sponsor Company Code', incident.sponsorCompanyCode],
        ['Sponsor Company Name', incident.sponsorCompanyName],
        ['Department', incident.department],
        ['Categories', (incident.categories || []).join(', ')],
        ['Injury Type', incident.injuryType],
        ['Treatment', incident.treatment?.type + (incident.treatment?.details ? ` - ${incident.treatment.details}` : '')],
        ['Back To Work', incident.backToWork ? 'Yes' : 'No'],
        ['Absence Duration', incident.absenceDuration ? `${incident.absenceDuration.value} ${incident.absenceDuration.unit}` : '—'],
        ['Reporter', incident.reporter?.name],
        ['Reporter Role', incident.reporter?.role],
        ['Reporter Contact', incident.reporter?.contact],
        ['Reporter Staff No', incident.reporter?.staffNo],
        ['Reporter Address', incident.reporter?.address],
        ['Date Completed', incident.dateCompleted?.slice(0,10)],
      ].map(([label, value]) => (
        <View key={label} style={styles.row}>
          <Text style={styles.label}>{label}</Text>
          <Text style={{ flex: 1 }}>{String(value || '—')}</Text>
        </View>
      ))}

      <Text style={styles.section}>Witnesses</Text>
      {(incident.witnesses || []).map((w, i) => (
        <View style={styles.card} key={i}>
          <Text style={styles.cardTitle}>#{i + 1} {w.name}</Text>
          <Text>Role: {w.role}</Text>
          <Text>Contact: {w.contact}</Text>
          <Text>Staff No.: {w.staffNo}</Text>
          <Text>Address: {w.address}</Text>
        </View>
      ))}

      <Text style={styles.section}>Involved</Text>
      {(incident.involved || []).map((w, i) => (
        <View style={styles.card} key={i}>
          <Text style={styles.cardTitle}>#{i + 1} {w.name}</Text>
          <Text>Role: {w.role}</Text>
          <Text>Contact: {w.contact}</Text>
          <Text>Staff No.: {w.staffNo}</Text>
          <Text>Address: {w.address}</Text>
        </View>
      ))}

      <Text style={styles.section}>Images</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {(incident.imageUrls || []).map((url, i) => (
          <Image key={i} source={{ uri: url }} style={{ width: 120, height: 120, borderRadius: 8, marginRight: 8, marginBottom: 8 }} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f8fafc' },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 10 },
  row: { flexDirection: 'row', marginBottom: 6, gap: 8 },
  label: { width: 170, fontWeight: '700' },
  section: { marginTop: 12, fontWeight: '800', fontSize: 16, marginBottom: 6 },
  card: { backgroundColor: 'white', borderWidth: 1, borderColor: '#eee', borderRadius: 10, padding: 10, marginBottom: 6 },
  cardTitle: { fontWeight: '700', marginBottom: 4 },
});
