import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import tw from 'twrnc';

const Watch = () => {
  return (
    <ScrollView style={tw`flex-1 bg-white`}>
      {/* Area Video */}
      <View style={tw`bg-black`}>
        <Image
          source={require('@/assets/images/dilan.jpg')} // ganti dengan file lokal kamu
          style={tw`w-full h-60`}
          resizeMode="cover"
        />
      </View>

      {/* Detail Konten */}
      <View style={tw`p-5`}>
        <Text style={tw`text-xl font-bold text-black mb-2`}>
          Dilan 1990 (Full Episode)
        </Text>
        <Text style={tw`text-gray-600 mb-4`}>
          Berlatar di Bandung tahun 1990, kisah ini menceritakan tentang Milea,
          siswi baru yang bertemu dengan Dilan — seorang siswa unik, cerdas, dan
          penuh kejutan. Hubungan mereka berkembang dengan cara yang manis dan
          tidak biasa, menghadirkan nostalgia masa remaja dan cinta pertama.
        </Text>

        {/* Tombol Interaksi */}
        <View style={tw`flex-row justify-around mb-6`}>
          <TouchableOpacity style={tw`items-center`}>
            <Ionicons name="heart-outline" size={26} color="#ff4757" />
            <Text style={tw`text-gray-700 mt-1`}>Suka</Text>
          </TouchableOpacity>

          <TouchableOpacity style={tw`items-center`}>
            <Ionicons name="chatbubble-outline" size={26} color="#555" />
            <Text style={tw`text-gray-700 mt-1`}>Komentar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={tw`items-center`}>
            <Ionicons name="share-social-outline" size={26} color="#1e90ff" />
            <Text style={tw`text-gray-700 mt-1`}>Bagikan</Text>
          </TouchableOpacity>
        </View>

        {/* Rekomendasi Video */}
        <Text style={tw`text-lg font-semibold mb-3`}>Rekomendasi Lainnya</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[1,].map((item) => (
            <View
              key={item}
              style={tw`mr-4 bg-gray-100 rounded-xl overflow-hidden w-40`}>
              <Image
                source={require('@/assets/images/ancika.jpg')} // bisa ganti sesuai lokal kamu
                style={tw`w-full h-24`}
                resizeMode="cover"
              />
              <View style={tw`p-2`}>
                <Text numberOfLines={2} style={tw`text-black font-semibold`}>
                  Rekomendasi {item}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
};

export default Watch;
