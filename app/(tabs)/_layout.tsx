import { Tabs } from 'expo-router';
import { View, Text } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

function ScanQRFloatingIcon() {
  return (
    <View className="mt-[-26px] items-center justify-center">
      <View
        className="h-[72px] w-[72px] items-center justify-center rounded-full bg-navy"
        style={{
          borderWidth: 4,
          borderColor: '#fff',
          borderCurve: 'continuous',
        }}>
        <MaterialIcons name="qr-code-scanner" size={32} color="#fff" />
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#7e1a96',
        tabBarInactiveTintColor: '#757575',
        tabBarStyle: {
          height: 85,
          paddingBottom: 28,
          paddingTop: 12,
          borderTopWidth: 0,
          backgroundColor: 'transparent',
          position: 'absolute',
          elevation: 0,
          shadowColor: 'transparent',
          shadowOpacity: 0,
          shadowRadius: 0,
        },
        tabBarBackground: () => (
          <View style={{ flex: 1, backgroundColor: '#fff' }}>
            <View
              style={{
                position: 'absolute',
                top: -26,
                left: '50%',
                marginLeft: -58,
                width: 116,
                height: 58,
                backgroundColor: '#fff',
                borderTopLeftRadius: 58,
                borderTopRightRadius: 58,
              }}
            />
          </View>
        ),
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <MaterialIcons name="home" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="loans"
        options={{
          title: 'Loans',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="real-estate-agent" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="scan"
        options={{
          title: 'Scan QR',
          tabBarIcon: () => <ScanQRFloatingIcon />,
          tabBarLabel: () => (
            <Text className="mt-1 text-[12px] font-semibold text-text-muted">Scan QR</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="insurance"
        options={{
          title: 'Insurance',
          tabBarIcon: ({ color }) => <MaterialIcons name="shield" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="invest"
        options={{
          title: 'Invest',
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="account-balance" size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
