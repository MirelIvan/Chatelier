import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  SafeAreaView,
} from 'react-native';
import { Link } from 'expo-router';
import { brand } from '@chatelier/shared';

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <View className="flex-1 items-center">
      <Text className="text-2xl font-black text-[#c5a05f]">{value}</Text>
      <Text className="text-[10px] text-white/50 mt-0.5 text-center">{label}</Text>
    </View>
  );
}

function ServiceCard({
  emoji,
  title,
  desc,
  href,
}: {
  emoji: string;
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link href={href as never} asChild>
      <TouchableOpacity
        activeOpacity={0.8}
        className="bg-[#1c1c1c] border border-[#2a2a2a] rounded-2xl p-4 mb-3"
      >
        <View className="flex-row items-start gap-3">
          <View className="w-10 h-10 rounded-xl bg-[#c5a05f15] border border-[#c5a05f30] items-center justify-center">
            <Text className="text-lg">{emoji}</Text>
          </View>
          <View className="flex-1">
            <Text className="text-white font-bold mb-1">{title}</Text>
            <Text className="text-white/60 text-sm leading-relaxed" numberOfLines={2}>{desc}</Text>
          </View>
          <Text className="text-[#c5a05f] text-lg mt-1">›</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-[#0d0d0d]">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-6 pb-8 bg-[#0d0d0d]">
          <View className="flex-row items-center gap-2 mb-6">
            <View className="w-8 h-8 rounded-full bg-[#c5a05f] items-center justify-center">
              <Text className="text-[#0d0d0d] font-black text-sm">C</Text>
            </View>
            <Text className="text-white font-bold text-lg">Chatelier</Text>
          </View>

          <Text className="text-3xl font-black text-white leading-tight mb-2">
            Arta în formă {'\n'}
            <Text className="text-[#c5a05f]">umană</Text>
          </Text>
          <Text className="text-white/60 text-sm leading-relaxed mb-6">
            Descoperă bucuria dansului alături de o comunitate care îți devine familie.
          </Text>

          <TouchableOpacity
            className="bg-[#c5a05f] rounded-full py-3.5 items-center"
            onPress={() => Linking.openURL(`tel:${brand.contact.phone.replace(/\s/g, '')}`)}
          >
            <Text className="text-[#0d0d0d] font-bold">Rezervă o Clasă</Text>
          </TouchableOpacity>
        </View>

        {/* Stats */}
        <View className="mx-5 bg-[#171717] border border-[#2a2a2a] rounded-2xl p-4 mb-6">
          <View className="flex-row">
            <StatItem value="500+" label="Membri Activi" />
            <View className="w-px bg-[#2a2a2a]" />
            <StatItem value="20+" label="Clase/Săpt" />
            <View className="w-px bg-[#2a2a2a]" />
            <StatItem value="5+" label="Ani Exp." />
            <View className="w-px bg-[#2a2a2a]" />
            <StatItem value="8" label="Instructori" />
          </View>
        </View>

        {/* Services */}
        <View className="px-5">
          <Text className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-1">Servicii</Text>
          <Text className="text-white text-xl font-bold mb-4">Ce Oferim</Text>

          <ServiceCard
            emoji="🎶"
            title="Clase Adulți"
            desc="Cursuri de dans pentru adulți la toate nivelurile — de la începători la avansați."
            href="/(tabs)/services"
          />
          <ServiceCard
            emoji="⭐"
            title="Clase Copii"
            desc="Programe speciale pentru copii de la 3 ani, combinate cu joacă și creativitate."
            href="/(tabs)/services"
          />
          <ServiceCard
            emoji="💍"
            title="Dansul Mirilor"
            desc="Coregrafie personalizată pentru primul dans al mirilor — o amintire de neuitat."
            href="/(tabs)/services"
          />
        </View>

        {/* About snippet */}
        <View className="mx-5 mt-6 bg-[#c5a05f10] border border-[#c5a05f20] rounded-2xl p-5">
          <Text className="text-white font-bold text-base mb-2">O Familie, Nu Doar un Studio</Text>
          <Text className="text-white/60 text-sm leading-relaxed">
            În cadrul Chatelier Studio am creat nu doar o frumoasă comunitate ci o adevărată familie, unde împărtășim aceleași valori despre sport, mișcare și voie bună.
          </Text>
        </View>

        {/* Quick Contact */}
        <View className="px-5 mt-6">
          <Text className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-3">Contact Rapid</Text>
          <View className="flex-row gap-3">
            <TouchableOpacity
              className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl p-3 items-center"
              onPress={() => Linking.openURL(brand.contact.phoneHref)}
            >
              <Text className="text-xl mb-1">📞</Text>
              <Text className="text-white/70 text-xs">Sună</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl p-3 items-center"
              onPress={() => Linking.openURL(brand.contact.emailHref)}
            >
              <Text className="text-xl mb-1">📧</Text>
              <Text className="text-white/70 text-xs">Email</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl p-3 items-center"
              onPress={() => Linking.openURL(brand.social.whatsapp)}
            >
              <Text className="text-xl mb-1">💬</Text>
              <Text className="text-white/70 text-xs">WhatsApp</Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 bg-[#1c1c1c] border border-[#2a2a2a] rounded-xl p-3 items-center"
              onPress={() => Linking.openURL(brand.social.instagram)}
            >
              <Text className="text-xl mb-1">📸</Text>
              <Text className="text-white/70 text-xs">Instagram</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
