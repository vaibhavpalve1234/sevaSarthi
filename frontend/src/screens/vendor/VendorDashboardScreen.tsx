import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Calendar, MapPin, Phone, User } from 'lucide-react-native';
import { AuthContext } from '../../context/AuthContext';
import { BookingService } from '../../core/services/BookingService';
import { Card } from '../../components/UI';

export default function VendorDashboardScreen() {
  const { user } = useContext(AuthContext);
  const [jobs, setJobs] = useState<any[]>([]);

  const fetchJobs = async () => {
    if (user) {
      try {
        const bookingService = BookingService.getInstance();
        const data = await bookingService.getUserBookings(user.id, 'vendor');
        setJobs(data);
      } catch (error) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [user]);

  const updateStatus = async (id: number, status: string) => {
    try {
      const bookingService = BookingService.getInstance();
      await bookingService.updateBookingStatus(id, status);
      Alert.alert('Success', `Job marked as ${status}`);
      fetchJobs();
    } catch (e) {
      Alert.alert('Error', 'Failed to update status');
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <Card>
      <View style={styles.rowBetween}>
        <Text style={styles.cardTitle}>{item.service_name}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.status.toUpperCase()}</Text>
        </View>
      </View>
      
      <View style={[styles.row, { marginTop: 12 }]}>
        <User size={16} color="#94A3B8" />
        <Text style={styles.metaText}> {item.customer_name}</Text>
      </View>
      
      <View style={[styles.row, { marginTop: 4 }]}>
        <Phone size={16} color="#94A3B8" />
        <Text style={styles.metaText}> {item.customer_phone}</Text>
      </View>

      <View style={[styles.row, { marginTop: 4 }]}>
        <MapPin size={16} color="#94A3B8" />
        <Text style={styles.metaText}> {item.location_address}</Text>
      </View>

      <View style={[styles.row, { marginTop: 4, marginBottom: 16 }]}>
        <Calendar size={16} color="#94A3B8" />
        <Text style={styles.metaText}> {new Date(item.scheduled_at).toLocaleString()}</Text>
      </View>

      {item.status === 'pending' && (
        <View style={styles.actionRow}>
          <TouchableOpacity style={[styles.btn, styles.btnSuccess]} onPress={() => updateStatus(item.id, 'accepted')}>
            <Text style={styles.btnText}>Accept</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnDanger]} onPress={() => updateStatus(item.id, 'cancelled')}>
            <Text style={styles.btnText}>Decline</Text>
          </TouchableOpacity>
        </View>
      )}

      {item.status === 'accepted' && (
        <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => updateStatus(item.id, 'in_progress')}>
          <Text style={styles.btnText}>Start Job</Text>
        </TouchableOpacity>
      )}

      {item.status === 'in_progress' && (
        <TouchableOpacity style={[styles.btn, styles.btnSuccess]} onPress={() => updateStatus(item.id, 'completed')}>
          <Text style={styles.btnText}>Mark Completed</Text>
        </TouchableOpacity>
      )}
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.p16}>
        <Text style={styles.headerTitle}>Partner Dashboard</Text>
        <Text style={styles.subtitle}>Your assigned jobs</Text>
        <FlatList data={jobs} keyExtractor={item => item.id.toString()} renderItem={renderItem} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  p16: { padding: 16, flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#ffffff' },
  subtitle: { fontSize: 14, color: '#94A3B8', marginBottom: 16 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#ffffff' },
  metaText: { fontSize: 14, color: '#CBD5E1' },
  badge: { backgroundColor: 'rgba(245, 158, 11, 0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 10, fontWeight: 'bold', color: '#FCD34D' },
  actionRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  btnPrimary: { backgroundColor: '#2F6BFF' },
  btnSuccess: { backgroundColor: '#10B981' },
  btnDanger: { backgroundColor: '#ef4444' },
  btnText: { color: '#ffffff', fontWeight: '600' }
});
