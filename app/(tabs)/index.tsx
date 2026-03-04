import { useState } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';

const QUICK_ACTIONS = [
  { label: 'Welcome to\nYONO' },
  { label: 'Security' },
  { label: 'Explore' },
  { label: 'Offers' },
];

const TOP_TABS = ['Banking', 'Lifestyle', 'Rewards'];

const PAYMENT_TABS = ['UPI', 'Fund Transfer', 'Bills', 'Yono Cash'];

const UPI_ICONS: { name: keyof typeof MaterialIcons.glyphMap }[] = [
  { name: 'account-balance-wallet' },
  { name: 'smartphone' },
  { name: 'account-balance' },
  { name: 'visibility' },
];

export default function Home() {
  const insets = useSafeAreaInsets();
  const [activeTopTab, setActiveTopTab] = useState(0);
  const [activePaymentTab, setActivePaymentTab] = useState(0);

  return (
    <View className="flex-1 bg-bg-light">
      {/* Status bar spacer */}
      <View style={{ height: insets.top }} className="bg-bg-light" />

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4">
          <View className="flex-row items-center gap-3">
            <View
              className="h-14 w-14 items-center justify-center rounded-full bg-white"
              style={{
                borderWidth: 2,
                borderColor: '#7e1a96',
                borderCurve: 'continuous',
                padding: 4,
              }}>
              <View
                className="w-full flex-1 items-center justify-center rounded-full"
                style={{ backgroundColor: '#D4A8E8' }}>
                <Text className="text-base font-semibold text-primary" selectable>
                  JV
                </Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <Text className="text-lg text-text-muted">Hello </Text>
              <Text className="text-xl font-bold text-text-main">Jasvider!</Text>
            </View>
          </View>
          <View className="flex-row gap-4">
            <MaterialIcons name="search" size={24} color="#7e1a96" />
            <MaterialIcons name="notifications-none" size={24} color="#7e1a96" />
            <MaterialIcons name="logout" size={24} color="#7e1a96" />
          </View>
        </View>

        {/* Quick Actions */}
        <View className="w-full flex-row justify-between px-6 py-6">
          {QUICK_ACTIONS.map((action, i) => (
            <View key={i} className="w-20 items-center">
              <View
                className="mb-3 h-20 w-20 rounded-full bg-gray-200"
                style={{ borderWidth: 1, borderColor: '#7e1a96', borderCurve: 'continuous' }}
              />
              <Text className="text-center text-[11px] font-bold leading-tight text-text-muted">
                {action.label}
              </Text>
            </View>
          ))}
        </View>

        {/* Top Tabs: Banking / Lifestyle / Rewards */}
        <View className="relative z-20 mt-2 flex-row items-end px-4">
          {TOP_TABS.map((tab, i) => (
            <Pressable
              key={tab}
              onPress={() => setActiveTopTab(i)}
              className="mr-2"
              style={
                activeTopTab === i
                  ? {
                      backgroundColor: '#ffffff',
                      borderTopLeftRadius: 18,
                      borderTopRightRadius: 18,
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                      borderWidth: 1,
                      borderColor: '#E5E7EB',
                      borderBottomWidth: 0,
                      paddingHorizontal: 18,
                      paddingTop: 12,
                      paddingBottom: 12,
                      marginBottom: -2,
                    }
                  : undefined
              }>
              <View className="items-center">
                <Text
                  className={
                    activeTopTab === i
                      ? 'text-[15px] font-semibold text-primary'
                      : 'px-3 py-2 text-[15px] font-medium text-text-muted'
                  }>
                  {tab}
                </Text>
                {activeTopTab === i && (
                  <View
                    className="mt-1"
                    style={{
                      width: 30,
                      height: 3,
                      borderRadius: 2,
                      backgroundColor: '#7e1a96',
                    }}
                  />
                )}
              </View>
            </Pressable>
          ))}
        </View>

        {/* Banking Content Area */}
        <View
          className="relative z-10 rounded-t-3xl bg-surface-light pb-8 pt-6"
          style={{
            borderCurve: 'continuous',
            borderWidth: 1,
            borderColor: '#E5E7EB',
            borderBottomWidth: 0,
          }}>
          {/* Account Cards Carousel */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24, gap: 16, paddingBottom: 16 }}>
            {/* Transaction Accounts Card */}
            <View
              className="w-80 overflow-hidden rounded-3xl"
              style={{ borderCurve: 'continuous' }}>
              <LinearGradient
                colors={['#8A2387', '#E94057']}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                className="relative p-6">
                {/* Decorative Circles Container - Used to mask circles strictly inside card */}
                <View className="pointer-events-none absolute bottom-0 left-0 right-0 top-0 z-0 overflow-hidden rounded-3xl">
                  {/* Top Right Circle */}
                  <View
                    className="absolute rounded-full"
                    style={{
                      width: 250,
                      height: 250,
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      right: -80,
                      top: -100,
                    }}
                  />
                  {/* Bottom Right Circle */}
                  <View
                    className="absolute rounded-full"
                    style={{
                      width: 250,
                      height: 250,
                      backgroundColor: 'rgba(92, 10, 114, 0.4)',
                      right: -30,
                      bottom: -80,
                    }}
                  />
                </View>

                <View className="relative z-10 mb-5 flex-row items-center justify-between">
                  <Text className="text-[13px] font-semibold tracking-wider text-white">
                    TRANSACTION ACCOUNTS (XX)
                  </Text>
                  <View className="h-6 w-6 items-center justify-center rounded-full border border-white/40">
                    <MaterialIcons name="visibility" size={14} color="white" />
                  </View>
                </View>
                <View className="relative z-10 mb-8">
                  <Text className="mb-1 text-[13px] font-medium text-white opacity-90">
                    Combined Balance
                  </Text>
                  <Text
                    className="text-[32px] font-bold text-white"
                    style={{ letterSpacing: 1 }}
                    selectable>
                    ₹XXXX.xx
                  </Text>
                </View>
                <View className="relative z-10 flex-row justify-between">
                  <Pressable>
                    <Text
                      className="pb-0.5 text-[14px] font-semibold text-white"
                      style={{ borderBottomWidth: 1, borderBottomColor: 'white' }}>
                      View Accounts
                    </Text>
                  </Pressable>
                  <Pressable>
                    <Text
                      className="pb-0.5 text-[14px] font-semibold text-white"
                      style={{ borderBottomWidth: 1, borderBottomColor: 'white' }}>
                      Transactions
                    </Text>
                  </Pressable>
                </View>
              </LinearGradient>
            </View>

            {/* Personal Finance Card */}
            <View
              className="w-64 rounded-xl bg-gray-50 p-5"
              style={{ borderWidth: 1, borderColor: '#f3f4f6', borderCurve: 'continuous' }}>
              <Text className="mb-3 text-xs font-bold tracking-wider text-primary">
                PERSONAL FINANCE
              </Text>
              <Text className="mb-6 text-sm leading-relaxed text-text-muted">
                One dashboard for your personal finance...
              </Text>
              <Pressable>
                <Text
                  className="text-sm font-medium text-primary"
                  style={{ textDecorationLine: 'underline' }}>
                  Start Now
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>

        {/* Payments & Transfers */}
        <View className="mt-6">
          <View className="px-6">
            <Text className="mb-5 text-[18px] font-semibold text-[#2C2C2C]">
              Payments & Transfers
            </Text>
          </View>

          {/* Payment Sub-tabs Container */}
          <View
            className="relative z-20 mt-2 flex-row items-end bg-bg-light px-4"
            style={{
              paddingTop: 10,
              paddingHorizontal: 12,
            }}>
            {PAYMENT_TABS.map((tab, i) => (
              <Pressable
                key={tab}
                onPress={() => setActivePaymentTab(i)}
                className="mr-2"
                style={
                  activePaymentTab === i
                    ? {
                        backgroundColor: '#ffffff',
                        borderTopLeftRadius: 16,
                        borderTopRightRadius: 16,
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                        borderTopWidth: 1,
                        borderLeftWidth: 1,
                        borderRightWidth: 1,
                        borderBottomWidth: 0,
                        borderTopColor: '#D0D4DE',
                        borderLeftColor: '#D0D4DE',
                        borderRightColor: '#D0D4DE',
                        minWidth: 94,
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: 12,
                        paddingTop: 8,
                        paddingBottom: 10,
                        marginBottom: -2,
                        zIndex: 2,
                      }
                    : undefined
                }>
                <View className="items-center">
                  <Text
                    className={
                      activePaymentTab === i
                        ? 'text-[13px] font-semibold text-[#7A2CF2]'
                        : 'text-[13px] font-medium text-[#8C8C8C]'
                    }
                    style={
                      activePaymentTab !== i
                        ? {
                            minWidth: 80,
                            textAlign: 'center',
                            paddingHorizontal: 6,
                            paddingVertical: 7,
                          }
                        : undefined
                    }>
                    {tab}
                  </Text>
                  {activePaymentTab === i && (
                    <View
                      className="mt-1"
                      style={{
                        width: 24,
                        height: 3,
                        borderRadius: 2,
                        backgroundColor: '#7A2CF2',
                      }}
                    />
                  )}
                </View>
              </Pressable>
            ))}
          </View>

          {/* UPI Content Area to match the design styling properly */}
          <View
            className="relative z-20 rounded-t-3xl bg-surface-light"
            style={{
              borderCurve: 'continuous',
              marginTop: -2,
              borderTopWidth: 0,
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderBottomWidth: 1,
              borderLeftColor: '#E5E7EB',
              borderRightColor: '#E5E7EB',
              borderBottomColor: '#E5E7EB',
            }}>
            <View className="px-4 pb-2 pt-4">
              {/* UPI ID & Enable UPI LITE */}
              <View className="mb-6 flex-row gap-3">
                <View
                  className="flex-1 items-center justify-center rounded-full bg-[#F1E7FF] px-4 py-3"
                  style={{ borderCurve: 'continuous' }}>
                  <Text className="text-sm font-medium text-[#7A2CF2]" numberOfLines={1} selectable>
                    UPI: 94510d4263@sbi
                  </Text>
                </View>
                <Pressable
                  className="flex-1 items-center justify-center rounded-full px-4 py-3"
                  style={{ borderWidth: 1, borderColor: '#7A2CF2', borderCurve: 'continuous' }}>
                  <Text className="text-sm font-medium text-[#7A2CF2]">Enable UPI LITE</Text>
                </Pressable>
              </View>

              {/* UPI Payments Header */}
              <View className="mb-4 flex-row items-center justify-between">
                <Text className="text-[16px] font-bold text-text-main">UPI Payments</Text>
                <Pressable>
                  <Text className="text-[15px] font-bold text-indigo-link">View All</Text>
                </Pressable>
              </View>

              {/* UPI Payment Icons Grid */}
              <View className="flex-row justify-between px-1 pb-2">
                {UPI_ICONS.map((icon, i) => (
                  <View key={i} className="items-center">
                    <View className="h-12 w-12 items-center justify-center rounded-xl">
                      <MaterialIcons name={icon.name} size={32} color="#7e1a96" />
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
