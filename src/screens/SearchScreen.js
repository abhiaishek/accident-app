import React, { useEffect, useState } from 'react';
import { View,SafeAreaView, Text, FlatList, Modal, Pressable, StyleSheet } from 'react-native';
import FilterBar from '../components/FilterBar';
import IncidentCard from '../components/IncidentCard';
import { searchIncidents } from '../services/firestore';

export default function SearchScreen({ navigation }) {
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const apply = async (f) => {
    setFilters(f);
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      const data = await searchIncidents(filters);
      setResults(data);
      setLoading(false);
    })();
  }, [filters]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Search & Report</Text>
      <FilterBar onApply={apply} />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id || item.ticketNumber}
        renderItem={({ item }) => (
          <IncidentCard
            item={item}
            onView={() => navigation.navigate('IncidentDetail', { incident: item })}
          />
        )}
        ListEmptyComponent={!loading ? <Text>No results</Text> : null}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  header: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
});
