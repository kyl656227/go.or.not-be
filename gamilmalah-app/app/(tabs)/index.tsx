import { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { placeService } from '../../services/placeService';
import { Category } from '../../types';

const CATEGORIES: { label: string; value: Category }[] = [
  { label: '관광지', value: 'TOUR' },
  { label: '맛집', value: 'FOOD' },
  { label: '쇼핑', value: 'SHOP' },
];

const CONGESTION_COLOR: Record<string, string> = {
  '여유': '#4CAF50',
  '보통': '#FF9800',
  '혼잡': '#F44336',
  '매우혼잡': '#9C27B0',
};

export default function PlacesScreen() {
  const [category, setCategory] = useState<Category>('TOUR');

  const { data: places, isLoading } = useQuery({
    queryKey: ['places', category],
    queryFn: () => placeService.getPlaces(category),
  });

  return (
    <View style={styles.container}>
      <Text style={styles.header}>가? 말아? 🤔</Text>
      <Text style={styles.sub}>대구 주요 장소 혼잡도</Text>

      {/* 카테고리 탭 */}
      <View style={styles.tabs}>
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c.value}
            style={[styles.tab, category === c.value && styles.tabActive]}
            onPress={() => setCategory(c.value)}>
            <Text style={[styles.tabText, category === c.value && styles.tabTextActive]}>
              {c.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {isLoading ? (
        <ActivityIndicator size="large" color="#FF6B35" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={places ?? []}
          keyExtractor={(item) => item.contentId}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <View style={[styles.badge, { backgroundColor: CONGESTION_COLOR[item.congestionLevel] ?? '#999' }]}>
                  <Text style={styles.badgeText}>{item.congestionLevel}</Text>
                </View>
              </View>
              <Text style={styles.address}>{item.address}</Text>
              {item.parkingAvailable != null && (
                <Text style={styles.parking}>
                  주차 잔여: {item.parkingAvailable} / {item.parkingTotal}
                </Text>
              )}
            </View>
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>장소 정보를 불러오는 중이에요</Text>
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
  tabs: { flexDirection: 'row', marginBottom: 16, gap: 8 },
  tab: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#EEE' },
  tabActive: { backgroundColor: '#FF6B35' },
  tabText: { color: '#666', fontWeight: '600' },
  tabTextActive: { color: '#FFF' },
  card: { backgroundColor: '#FFF', borderRadius: 12, padding: 16, marginBottom: 12, elevation: 2 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A1A', flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: '#FFF', fontSize: 12, fontWeight: '600' },
  address: { fontSize: 13, color: '#888', marginTop: 2 },
  parking: { fontSize: 13, color: '#FF6B35', marginTop: 6 },
  empty: { textAlign: 'center', color: '#AAA', marginTop: 60, fontSize: 15 },
});
