import React, { useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import { Button, Card } from '../../components/UI';

export default function ProfileScreen() {
  const { user, logout } = useContext(AuthContext);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.p16}>
        <Text style={styles.headerTitle}>Profile</Text>
        
        <Card>
          <Text style={styles.label}>Phone Number</Text>
          <Text style={styles.value}>{user?.phone || 'Not available'}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.label}>Role</Text>
          <Text style={styles.value}>{user?.role?.toUpperCase()}</Text>
        </Card>

        <Button title="Log Out" variant="danger" onPress={logout} style={{ marginTop: 24 }} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  p16: { padding: 16, flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginBottom: 24 },
  label: { fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', fontWeight: '600', marginBottom: 4 },
  value: { fontSize: 18, color: '#ffffff', fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#334155', marginVertical: 16 },
});
