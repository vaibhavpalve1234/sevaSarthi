import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { Star, Clock } from 'lucide-react-native';
import { MarketService } from '../../core/services/MarketService';
import { Card, Input } from '../../components/UI';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'CustomerRoot'>;
};

export default function CustomerHomeScreen({ navigation }: Props) {
  const [services, setServices] = useState<any[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const marketService = MarketService.getInstance();
        const data = await marketService.getAllServices();
        setServices(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchServices();
  }, []);

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity onPress={() => navigation.navigate('ServiceDetails', { service: item })}>
      <Card>
        <View style={styles.rowBetween}>
          <Text style={styles.cardTitle}>{item.name}</Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>
        <View style={styles.row}>
          <Star size={16} color="#f59e0b" />
          <Text style={styles.subtitle}> {item.rating} • {item.business_name}</Text>
        </View>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
        <View style={[styles.row, { marginTop: 12 }]}>
          <Clock size={16} color="#94A3B8" />
          <Text style={styles.metaText}> {item.duration_minutes} mins</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.p16}>
        <Text style={styles.headerTitle}>Find a Service</Text>
        <Input placeholder="Search for cleaning, plumbing..." />
        <FlatList
          data={services}
          keyExtractor={item => item.id.toString()}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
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
  price: { fontSize: 18, fontWeight: 'bold', color: '#10B981' },
  subtitle: { fontSize: 14, color: '#94A3B8' },
  description: { fontSize: 14, color: '#CBD5E1', marginTop: 8 },
  metaText: { fontSize: 12, color: '#94A3B8' },
});
