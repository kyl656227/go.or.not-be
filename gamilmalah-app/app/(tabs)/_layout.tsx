import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#FF6B35' }}>
      <Tabs.Screen
        name="index"
        options={{ title: '장소', tabBarLabel: '장소 찾기' }}
      />
      <Tabs.Screen
        name="parking"
        options={{ title: '주차', tabBarLabel: '주차장' }}
      />
    </Tabs>
  );
}
