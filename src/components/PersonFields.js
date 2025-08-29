import React from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';

export default function PersonFields({ title, people, setPeople }) {
  const update = (idx, key, val) => {
    const copy = [...people];
    copy[idx] = { ...copy[idx], [key]: val };
    setPeople(copy);
  };

  const add = () => setPeople([...(people || []), { name: '', role: '', contact: '', staffNo: '', address: '' }]);
  const remove = (idx) => setPeople(people.filter((_, i) => i !== idx));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {(people || []).map((p, idx) => (
        <View key={idx} style={styles.card}>
          <Text style={styles.cardTitle}>#{idx + 1}</Text>
          <TextInput style={styles.input} placeholder="Name" value={p.name} onChangeText={(t) => update(idx, 'name', t)} />
          <TextInput style={styles.input} placeholder="Role" value={p.role} onChangeText={(t) => update(idx, 'role', t)} />
          <TextInput style={styles.input} placeholder="Contact" value={p.contact} onChangeText={(t) => update(idx, 'contact', t)} />
          <TextInput style={styles.input} placeholder="Staff No." value={p.staffNo} onChangeText={(t) => update(idx, 'staffNo', t)} />
          <TextInput style={styles.input} placeholder="Address" value={p.address} onChangeText={(t) => update(idx, 'address', t)} />
          <Pressable onPress={() => remove(idx)} style={styles.removeBtn}><Text style={{ color: 'white' }}>Remove</Text></Pressable>
        </View>
      ))}
      <Pressable onPress={add} style={styles.addBtn}><Text style={{ color: 'white' }}>Add</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 12 },
  title: { fontWeight: '700', fontSize: 16, marginBottom: 6 },
  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 8, backgroundColor: 'white' },
  cardTitle: { fontWeight: '600', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8, marginBottom: 6 },
  addBtn: { backgroundColor: '#2563eb', padding: 10, borderRadius: 8, alignSelf: 'flex-start' },
  removeBtn: { backgroundColor: '#ef4444', padding: 8, borderRadius: 8, alignSelf: 'flex-start', marginTop: 6 },
});
