import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { Ionicons } from '@expo/vector-icons';

const liveData = [
  {
    id: 1,
    title: 'Ancika Live',
    viewers: '12.4K penonton',
    thumbnail: require('@/assets/images/ancika.jpg'),
  },
  {
    id: 2,
    title: 'Bila Esok Ibu Tiada Live',
    viewers: '8.9K penonton',
    thumbnail: require('@/assets/images/BilaEsokIbuTiada.jpg'),
  },
  {
    id: 3,
    title: 'Peaky Blinders Live',
    viewers: '5.2K penonton',
    thumbnail: require('@/assets/images/PEAKY.png'),
  },
];

const Live = () => {
  return (
    <ScrollView style={tw`flex-1 bg-white`}>
      <View style={tw`p-5`}>
        {/* Header */}
        <View style={tw`flex-row justify-between items-center mb-5`}>
          <Text style={tw`text-2xl font-bold text-black`}>Live Streaming</Text>
          <Ionicons name="tv-outline" size={28} color="#007bff" />
        </View>

        {/* Subtitle */}
        <Text style={tw`text-gray-600 mb-5`}>
          Tonton siaran langsung olahraga, berita, dan hiburan favoritmu kapan saja.
        </Text>

        {/* Daftar Live */}
        {liveData.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={tw`mb-5 bg-gray-100 rounded-xl overflow-hidden shadow-sm`}
            activeOpacity={0.8}>
            <Image
              source={item.thumbnail}
              style={tw`w-full h-50`}
              resizeMode="cover"
            />
            <View style={tw`p-4`}>
              <Text style={tw`text-lg font-bold text-black`}>{item.title}</Text>
              <Text style={tw`text-gray-500 mt-1`}>{item.viewers}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
};

export default Live;
