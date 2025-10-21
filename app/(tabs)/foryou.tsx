import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import tw from 'twrnc';
import { Ionicons } from '@expo/vector-icons';

const forYouData = [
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

const ForYou = () => {
  return (
    <ScrollView style={tw`flex-1 bg-white`}>
      <View style={tw`p-5`}>
        {/* Header */}
        <View style={tw`flex-row justify-between items-center mb-5`}>
          <Text style={tw`text-2xl font-bold text-black`}>For You</Text>
          <Ionicons name="heart" size={26} color="#ff4757" />
        </View>

        {/* Subtitle */}
        <Text style={tw`text-gray-600 mb-5`}>
          Rekomendasi video pilihan untukmu 🎬
        </Text>

        {/* Grid Video */}
        <View style={tw`flex-row flex-wrap justify-between`}>
          {forYouData.map((item) => (
            <View
              key={item.id}
              style={tw`w-[48%] bg-gray-100 rounded-xl mb-5 shadow-sm overflow-hidden`}>
              <Image
                source={item.thumbnail}
                style={tw`w-full h-40`}
                resizeMode="cover"
              />
              <View style={tw`p-3`}>
                <Text
                  numberOfLines={2}
                  style={tw`text-black font-semibold text-base`}>
                  {item.title}
                </Text>

                <TouchableOpacity
                  style={tw`bg-blue-500 mt-3 py-2 rounded-lg`}
                  activeOpacity={0.8}>
                  <Text style={tw`text-center text-white font-bold`}>
                    Tonton
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

export default ForYou;
