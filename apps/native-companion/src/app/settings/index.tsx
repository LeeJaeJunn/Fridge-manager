import { useRouter } from 'expo-router';
import { Alert, Text, View } from 'react-native';

import { Button, Card, Screen } from '@/components';
import { useAuth } from '@/context/auth';

/** 설정 허브의 이동 행 (라벨 + 화살표) */
function SettingsRow({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Card
      onPress={onPress}
      radius="2xl"
      className="flex-row items-center justify-between px-5 py-4"
    >
      <Text className="text-base text-ink">{label}</Text>
      <Text className="text-lg text-ink-faint">›</Text>
    </Card>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const { logout } = useAuth();

  function confirmLogout() {
    Alert.alert('로그아웃', '정말 로그아웃할까요?', [
      { text: '취소', style: 'cancel' },
      { text: '로그아웃', style: 'destructive', onPress: () => void logout() },
    ]);
  }

  return (
    <Screen scroll edges={['bottom']} contentClassName="gap-2.5 px-6 py-8">
      <SettingsRow label="계정" onPress={() => router.push('/settings/account')} />
      <SettingsRow label="캐릭터 설정" onPress={() => router.push('/settings/character')} />
      <SettingsRow label="AI 메모리 관리" onPress={() => router.push('/settings/memory')} />

      <View className="mt-auto pt-6">
        <Button label="로그아웃" variant="secondary" onPress={confirmLogout} />
      </View>
    </Screen>
  );
}
