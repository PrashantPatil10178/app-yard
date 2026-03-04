import { View, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function Insurance() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 items-center justify-center bg-bg-light"
      style={{ paddingTop: insets.top }}>
      <Text className="text-lg font-medium text-text-main">Insurance</Text>
    </View>
  );
}
