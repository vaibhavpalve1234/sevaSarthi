import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { Card } from '../../components/UI';

export default function AdminDashboardScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.p16}>
        <Text style={styles.headerTitle}>Admin Overview</Text>
        
        <View style={styles.grid}>
          <Card style={styles.gridItem}>
            <Text style={styles.statLabel}>Total Users</Text>
            <Text style={styles.statValue}>1,248</Text>
          </Card>
          <Card style={styles.gridItem}>
            <Text style={styles.statLabel}>Active Partners</Text>
            <Text style={styles.statValue}>84</Text>
          </Card>
          <Card style={styles.gridItem}>
            <Text style={styles.statLabel}>Total Bookings</Text>
            <Text style={styles.statValue}>3,492</Text>
          </Card>
          <Card style={styles.gridItem}>
            <Text style={styles.statLabel}>Revenue</Text>
            <Text style={styles.statValue}>$42k</Text>
          </Card>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  p16: { padding: 16, flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  gridItem: { width: '48%', marginBottom: 16 },
  statLabel: { fontSize: 14, color: '#94A3B8', marginBottom: 8 },
  statValue: { fontSize: 28, fontWeight: 'bold', color: '#2F6BFF' },
});
