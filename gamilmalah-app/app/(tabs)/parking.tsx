import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { parkingService } from '../../services/parkingService';

// 대구 동성로 기준 좌표 (기본값)
const DEFAULT_LAT = 35.8686;
const DEFAULT_LNG = 128.5972;

export default function ParkingScreen() {
  const { data: parkings, isLoading } = useQuery({
    queryKey: ['parking', DEFAULT_LAT, DEFAULT_LNG],
    queryFn: () => parkingService.getNearbyParking(DEFAULT_LAT, DEFAULT_LNG),
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>주차장 찾기</Text>
      <Text style={styles.sub}>근처 실시간 주차 잔여 공간</Text>

      {isLoading ? (
        <ActivityIndicator size="large" color="#FF6B35" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={parkings ?? []}
          keyExtractor={(item) => item.parkingId}
          renderItem={({ item }) => {
            const ratio = item.totalSpaces > 0
              ? item.availableSpaces / item.totalSpaces
              : 0;
            const color = ratio > 0.5 ? '#4CAF50' : ratio > 0.2 ? '#FF9800' : '#F44336';

            return (
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{item.name}</Text>
                  <Text style={[styles.available, { color }]}>
                    {item.availableSpaces}칸
                  </Text>
                </View>
                <Text style={styles.address}>{item.address}</Text>
                <Text style={styles.meta}>
                  {item.distanceKm.toFixed(1)}km · {item.feeInfo}
                </Text>
              </View>
            );
          }}
          ListEmptyComponent={
            <Text style={styles.empty}>주차장 정보를 불러오는 중이에요</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9', paddingTop: 60, paddingHorizontal: 16 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#1A1A1A' },
  sub: { fontSize: 14, color: '#888', marginBottom: 16 },
  card: { backgroundColor: '#FFF', borderRadius: 12, padding: 16, marginBottom: 12, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', flex: 1 },
  available: { fontSize: 20, fontWeight: 'bold' },
  address: { fontSize: 13, color: '#888', marginTop: 4 },
  meta: { fontSize: 12, color: '#AAA', marginTop: 4 },
  empty: { textAlign: 'center', color: '#AAA', marginTop: 60, fontSize: 15 },
});
