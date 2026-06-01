import { View, Text, ScrollView, TouchableOpacity, Linking, SafeAreaView } from 'react-native';
import { brand } from '@chatelier/shared';

const WHATSAPP_MSG = encodeURIComponent('Bună ziua! Aș dori să rezerv o clasă de dans la Chatelier Studio.');

export default function ScheduleScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#0d0d0d]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-6 pb-8">
          <Text className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-1">Program</Text>
          <Text className="text-white text-2xl font-black mb-1">Rezervă o Ședință</Text>
          <Text className="text-white/60 text-sm">Hai să te distrezi cu noi! Alege metoda preferată de rezervare.</Text>
        </View>

        <View className="px-5 space-y-4 gap-4">
          {/* WhatsApp */}
          <TouchableOpacity
            className="bg-[#1c1c1c] border border-[#25D366]/30 rounded-2xl p-5"
            activeOpacity={0.8}
            onPress={() => Linking.openURL(`https://wa.me/40774006199?text=${WHATSAPP_MSG}`)}
          >
            <View className="flex-row items-center gap-4">
              <View className="w-12 h-12 rounded-full bg-[#25D366]/20 items-center justify-center">
                <Text className="text-2xl">💬</Text>
              </View>
              <View className="flex-1">
                <Text className="text-white font-bold mb-0.5">WhatsApp</Text>
                <Text className="text-white/60 text-sm">Răspuns rapid prin mesaj</Text>
              </View>
              <Text className="text-[#25D366] text-lg">›</Text>
            </View>
          </TouchableOpacity>

          {/* Phone */}
          <TouchableOpacity
            className="bg-[#1c1c1c] border border-[#c5a05f]/30 rounded-2xl p-5"
            activeOpacity={0.8}
            onPress={() => Linking.openURL(brand.contact.phoneHref)}
          >
            <View className="flex-row items-center gap-4">
              <View className="w-12 h-12 rounded-full bg-[#c5a05f]/20 items-center justify-center">
                <Text className="text-2xl">📞</Text>
              </View>
              <View className="flex-1">
                <Text className="text-white font-bold mb-0.5">Sună-ne</Text>
                <Text className="text-white/60 text-sm">{brand.contact.phone}</Text>
              </View>
              <Text className="text-[#c5a05f] text-lg">›</Text>
            </View>
          </TouchableOpacity>

          {/* Email */}
          <TouchableOpacity
            className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl p-5"
            activeOpacity={0.8}
            onPress={() => Linking.openURL(`mailto:${brand.contact.email}?subject=Rezervare%20clasa%20dans`)}
          >
            <View className="flex-row items-center gap-4">
              <View className="w-12 h-12 rounded-full bg-white/5 items-center justify-center">
                <Text className="text-2xl">📧</Text>
              </View>
              <View className="flex-1">
                <Text className="text-white font-bold mb-0.5">Email</Text>
                <Text className="text-white/60 text-sm">{brand.contact.email}</Text>
              </View>
              <Text className="text-white/30 text-lg">›</Text>
            </View>
          </TouchableOpacity>

          {/* Hours info */}
          <View className="bg-[#c5a05f10] border border-[#c5a05f20] rounded-2xl p-5">
            <View className="flex-row items-center gap-2 mb-3">
              <Text className="text-lg">🕐</Text>
              <Text className="text-white font-semibold">Program Birou</Text>
            </View>
            <Text className="text-white/60 text-sm">{brand.contact.hours.ro}</Text>
            <Text className="text-white/40 text-xs mt-1">Sâmbătă – Duminică: Închis</Text>
          </View>

          {/* Cancel section */}
          <View className="mt-4">
            <Text className="text-white font-bold text-base mb-2">Anulează Rezervarea</Text>
            <Text className="text-white/60 text-sm mb-4">
              Dacă ai greșit rezervarea sau nu te mai prezinți, ajută-ne și anulează rezervarea!
            </Text>
            <TouchableOpacity
              className="border border-[#c5a05f]/50 rounded-xl py-3.5 items-center"
              onPress={() => Linking.openURL(`https://wa.me/40774006199?text=${encodeURIComponent('Bună ziua! Doresc să anulez rezervarea mea.')}`)}
            >
              <Text className="text-[#c5a05f] font-semibold">Anulează prin WhatsApp</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
