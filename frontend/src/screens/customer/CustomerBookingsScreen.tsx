import React, { useState, useEffect, useContext } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { Calendar, MapPin } from 'lucide-react-native';
import { AuthContext } from '../../context/AuthContext';
import { BookingService } from '../../core/services/BookingService';
import { Card } from '../../components/UI';

export default function CustomerBookingsScreen() {
  const { user } = useContext(AuthContext);
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    const fetchBookings = async () => {
      if (user) {
        try {
          const bookingService = BookingService.getInstance();
          const data = await bookingService.getUserBookings(user.id, 'customer');
          setBookings(data);
        } catch (error) {
          console.error(error);
        }
      }
    };
    fetchBookings();
  }, [user]);

  const renderItem = ({ item }: { item: any }) => (
    <Card>
      <View style={styles.rowBetween}>
        <Text style={styles.cardTitle}>{item.service_name}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.status.toUpperCase()}</Text>
        </View>
      </View>
      <Text style={styles.subtitle}>{item.business_name}</Text>
      <View style={[styles.row, { marginTop: 8 }]}>
        <Calendar size={16} color="#94A3B8" />
        <Text style={styles.metaText}> {new Date(item.scheduled_at).toLocaleString()}</Text>
      </View>
      <View style={[styles.row, { marginTop: 4 }]}>
        <MapPin size={16} color="#94A3B8" />
        <Text style={styles.metaText}> {item.location_address}</Text>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.p16}>
        <Text style={styles.headerTitle}>My Bookings</Text>
        <FlatList data={bookings} keyExtractor={item => item.id.toString()} renderItem={renderItem} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  p16: { padding: 16, flex: 1 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#ffffff', marginBottom: 16 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center' },
  cardTitle: { fontSize: 18, fontWeight: '600', color: '#ffffff' },
  subtitle: { fontSize: 14, color: '#94A3B8' },
  metaText: { fontSize: 12, color: '#CBD5E1' },
  badge: { backgroundColor: 'rgba(245, 158, 11, 0.2)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 10, fontWeight: 'bold', color: '#FCD34D' },
});
