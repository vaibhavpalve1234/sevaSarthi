import React, { useState, useContext } from 'react';
import { View, Text, ScrollView, StyleSheet, Alert } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import { BookingService } from '../../core/services/BookingService';
import { Button, Input } from '../../components/UI';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ServiceDetails'>;
  route: RouteProp<RootStackParamList, 'ServiceDetails'>;
};

export default function ServiceDetailsScreen({ route, navigation }: Props) {
  const { service } = route.params;
  const { user } = useContext(AuthContext);
  const [date, setDate] = useState('');
  const [address, setAddress] = useState('');

  const handleBook = async () => {
    try {
      const bookingService = BookingService.getInstance();
      await bookingService.createBooking({
        customer_id: user?.id,
        service_id: service.id,
        scheduled_at: date,
        location_address: address
      });
      Alert.alert('Success', 'Booking confirmed!');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', 'Failed to book service.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.heroImage} />
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{service.name}</Text>
        <Text style={styles.subtitle}>{service.business_name}</Text>
        
        <View style={styles.statsBox}>
          <View>
            <Text style={styles.label}>Price</Text>
            <Text style={styles.priceLarge}>${service.price}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.label}>Duration</Text>
            <Text style={styles.value}>{service.duration_minutes} mins</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{service.description}</Text>

        <Text style={styles.sectionTitle}>Book Appointment</Text>
        <Text style={styles.label}>Date & Time (YYYY-MM-DD HH:MM)</Text>
        <Input placeholder="e.g. 2026-03-01 10:00" value={date} onChangeText={setDate} />
        
        <Text style={styles.label}>Service Address</Text>
        <Input placeholder="123 Main St" value={address} onChangeText={setAddress} />

        <Button title="Confirm Booking" onPress={handleBook} disabled={!date || !address} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0B132B' },
  heroImage: { height: 200, backgroundColor: '#1E293B' },
  detailsContainer: { padding: 20, backgroundColor: '#0B132B', borderTopLeftRadius: 24, borderTopRightRadius: 24, marginTop: -24 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#ffffff' },
  subtitle: { fontSize: 16, color: '#94A3B8', marginBottom: 16 },
  statsBox: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: '#1E293B', padding: 16, borderRadius: 12, marginBottom: 16 },
  label: { fontSize: 12, color: '#94A3B8', textTransform: 'uppercase', fontWeight: '600', marginBottom: 4 },
  value: { fontSize: 16, color: '#ffffff', fontWeight: '500' },
  priceLarge: { fontSize: 24, fontWeight: 'bold', color: '#10B981' },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#ffffff', marginTop: 16, marginBottom: 8 },
  description: { fontSize: 14, color: '#CBD5E1', lineHeight: 22, marginBottom: 16 },
});
