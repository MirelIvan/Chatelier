import { View, Text, ScrollView, TouchableOpacity, Linking, SafeAreaView } from 'react-native';
import { brand } from '@chatelier/shared';

function ContactRow({
  emoji,
  label,
  value,
  onPress,
}: {
  emoji: string;
  label: string;
  value: string;
  onPress?: () => void;
}) {
  const Row = (
    <View className="flex-row items-center gap-4 bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl p-4">
      <View className="w-10 h-10 rounded-xl bg-[#c5a05f15] border border-[#c5a05f20] items-center justify-center">
        <Text className="text-lg">{emoji}</Text>
      </View>
      <View className="flex-1">
        <Text className="text-white/40 text-xs mb-0.5">{label}</Text>
        <Text className="text-white font-medium text-sm">{value}</Text>
      </View>
      {onPress && <Text className="text-[#c5a05f] text-lg">›</Text>}
    </View>
  );

  return onPress ? (
    <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
      {Row}
    </TouchableOpacity>
  ) : (
    <View>{Row}</View>
  );
}

export default function ContactScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#0d0d0d]">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-5 pt-6 pb-8">
          <Text className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-1">Contact</Text>
          <Text className="text-white text-2xl font-black mb-1">Contactează-ne</Text>
          <Text className="text-white/60 text-sm">Nu ezita să ne contactezi. Suntem aici pentru tine.</Text>
        </View>

        <View className="px-5 gap-3">
          {/* Contact details */}
          <Text className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-1">Informații</Text>

          <ContactRow
            emoji="📞"
            label="Telefon"
            value={brand.contact.phone}
            onPress={() => Linking.openURL(brand.contact.phoneHref)}
          />
          <ContactRow
            emoji="📧"
            label="Email"
            value={brand.contact.email}
            onPress={() => Linking.openURL(brand.contact.emailHref)}
          />
          <ContactRow
            emoji="📍"
            label="Adresă"
            value={brand.contact.addressShort}
            onPress={() => Linking.openURL(brand.contact.mapUrl)}
          />
          <ContactRow
            emoji="🕐"
            label="Program"
            value="Luni – Vineri: 10:00 – 18:00"
          />

          {/* Social */}
          <Text className="text-white/40 text-xs uppercase tracking-widest font-semibold mt-4 mb-2">Social Media</Text>

          <View className="flex-row gap-3">
            {[
              { emoji: '📘', label: 'Facebook', url: brand.social.facebook },
              { emoji: '📸', label: 'Instagram', url: brand.social.instagram },
              { emoji: '🎵', label: 'TikTok', url: brand.social.tiktok },
              { emoji: '💬', label: 'WhatsApp', url: brand.social.whatsapp },
            ].map((s) => (
              <TouchableOpacity
                key={s.label}
                className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl py-3 items-center"
                onPress={() => Linking.openURL(s.url)}
                activeOpacity={0.8}
              >
                <Text className="text-xl mb-1">{s.emoji}</Text>
                <Text className="text-white/60 text-[10px]">{s.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Company info */}
          <View className="mt-6 bg-[#171717] border border-[#2a2a2a] rounded-2xl p-4">
            <Text className="text-white/30 text-xs mb-2 uppercase tracking-wider">Informații Companie</Text>
            <Text className="text-white/50 text-sm">{brand.company.name}</Text>
            <Text className="text-white/30 text-xs mt-1">CUI: {brand.company.cui}</Text>
            <Text className="text-white/30 text-xs">{brand.company.registration}</Text>
          </View>

          {/* Big CTA */}
          <TouchableOpacity
            className="mt-4 bg-[#c5a05f] rounded-2xl py-4 items-center"
            onPress={() => Linking.openURL(brand.contact.phoneHref)}
          >
            <Text className="text-[#0d0d0d] font-bold text-base">Sună Acum</Text>
            <Text className="text-[#0d0d0d]/70 text-xs mt-0.5">{brand.contact.phone}</Text>
          </TouchableOpacity>
        </View>

        <View className="h-8" />
      </ScrollView>
    </SafeAreaView>
  );
}
