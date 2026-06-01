import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useState } from 'react';
import { Link } from 'expo-router';
import { kidsClasses, services } from '@chatelier/shared';

type Tab = 'adults' | 'kids' | 'wedding';

export default function ServicesScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('adults');

  return (
    <SafeAreaView className="flex-1 bg-[#0d0d0d]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-6 pb-4">
          <Text className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-1">Servicii</Text>
          <Text className="text-white text-2xl font-black mb-1">Ce Oferim</Text>
          <Text className="text-white/60 text-sm">Programe pentru toate vârstele și nivelurile</Text>
        </View>

        {/* Tabs */}
        <View className="flex-row mx-5 bg-[#171717] rounded-xl p-1 mb-6 gap-1">
          {(['adults', 'kids', 'wedding'] as Tab[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-lg items-center ${activeTab === tab ? 'bg-[#c5a05f]' : ''}`}
            >
              <Text className={`text-xs font-semibold ${activeTab === tab ? 'text-[#0d0d0d]' : 'text-white/60'}`}>
                {tab === 'adults' ? 'Adulți' : tab === 'kids' ? 'Copii' : 'Nuntă'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View className="px-5 pb-6">
          {activeTab === 'adults' && (
            <View>
              <View className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl p-5 mb-4">
                <Text className="text-4xl mb-3">🎶</Text>
                <Text className="text-white font-bold text-lg mb-2">Clase Adulți</Text>
                <Text className="text-white/60 text-sm leading-relaxed mb-4">
                  {services[0].description.ro}
                </Text>
                <Text className="text-[#c5a05f] text-xs font-semibold uppercase tracking-wider mb-3">Stiluri Disponibile</Text>
                {['💃 Dans Latin — Salsa, Bachata, Cumbia', '🕺 Dans de Salon — Vals, Tango, Foxtrot', '🎭 Dans Contemporan — Expresie liberă', '🏃 Dans Fitness — Zumba și clase energice'].map((style) => (
                  <View key={style} className="flex-row items-center gap-2 mb-2">
                    <View className="w-1.5 h-1.5 rounded-full bg-[#c5a05f]" />
                    <Text className="text-white/70 text-sm">{style}</Text>
                  </View>
                ))}
              </View>
              <Link href="/(tabs)/schedule" asChild>
                <TouchableOpacity className="bg-[#c5a05f] rounded-xl py-3.5 items-center">
                  <Text className="text-[#0d0d0d] font-bold">Rezervă o Clasă</Text>
                </TouchableOpacity>
              </Link>
            </View>
          )}

          {activeTab === 'kids' && (
            <View>
              {kidsClasses.map((cls, i) => (
                <View key={cls.id} className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl p-4 mb-3">
                  <View className="flex-row items-start gap-3">
                    <Text className="text-3xl">{i === 0 ? '🌟' : i === 1 ? '⭐' : '🏆'}</Text>
                    <View className="flex-1">
                      <View className="flex-row items-center gap-2 mb-1">
                        <Text className="text-white font-bold">{cls.name}</Text>
                        <View className="bg-[#c5a05f15] border border-[#c5a05f30] rounded-full px-2 py-0.5">
                          <Text className="text-[#c5a05f] text-[10px] font-medium">{cls.ageRange.ro}</Text>
                        </View>
                      </View>
                      <Text className="text-white/60 text-sm leading-relaxed mb-2" numberOfLines={3}>
                        {cls.description.ro}
                      </Text>
                      <Text className="text-white/40 text-xs">👩‍🏫 {cls.instructors.join(', ')}</Text>
                    </View>
                  </View>
                </View>
              ))}
              <Link href="/(tabs)/schedule" asChild>
                <TouchableOpacity className="bg-[#c5a05f] rounded-xl py-3.5 items-center mt-2">
                  <Text className="text-[#0d0d0d] font-bold">Înscrie Acum</Text>
                </TouchableOpacity>
              </Link>
            </View>
          )}

          {activeTab === 'wedding' && (
            <View>
              <View className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl p-5 mb-4">
                <Text className="text-center text-5xl mb-4">💍</Text>
                <Text className="text-white font-bold text-lg text-center mb-2">Dansul Mirilor</Text>
                <Text className="text-[#c5a05f] text-center text-sm font-medium mb-4">Primul Vostru Dans — Cel Mai Special Moment</Text>
                <Text className="text-white/60 text-sm leading-relaxed mb-5">
                  {services[2].description.ro}
                </Text>
                {[
                  { n: '1', title: 'Consultație gratuită', desc: 'Discutăm muzica, stilul și sesiunile' },
                  { n: '2', title: 'Coregrafie personalizată', desc: 'Creăm ceva unic pentru voi' },
                  { n: '3', title: 'Repetare și perfecționare', desc: 'Până vă simțiți perfect pregătiți' },
                  { n: '4', title: 'Ziua cea mare', desc: 'Dansați cu încredere și eleganță' },
                ].map((step) => (
                  <View key={step.n} className="flex-row items-start gap-3 mb-3">
                    <View className="w-7 h-7 rounded-full bg-[#c5a05f15] border border-[#c5a05f30] items-center justify-center shrink-0">
                      <Text className="text-[#c5a05f] text-xs font-bold">{step.n}</Text>
                    </View>
                    <View>
                      <Text className="text-white font-semibold text-sm">{step.title}</Text>
                      <Text className="text-white/50 text-xs">{step.desc}</Text>
                    </View>
                  </View>
                ))}
              </View>
              <Link href="/(tabs)/contact" asChild>
                <TouchableOpacity className="bg-[#c5a05f] rounded-xl py-3.5 items-center">
                  <Text className="text-[#0d0d0d] font-bold">Programează Consultația</Text>
                </TouchableOpacity>
              </Link>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
