import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import tw from 'twrnc';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Menu from '@/components/Menu';
import ButtonSosmed from '@/components/ButtonSosmed';

const Home = () => {
  const menuData = [
    { icon: 'tv', title: 'Laliga' },
    { icon: 'tv', title: 'Sport' },
    { icon: 'tv', title: 'Premier' },
    { icon: 'tv', title: 'TV Show' },
    { icon: 'tv', title: 'Movie' },
    { icon: 'tv', title: 'Kids' },
  ];

  return (
    <SafeAreaView style={tw`flex-1 bg-white`}>
      {/* ScrollView utama harus flexGrow: 1 */}
      <ScrollView contentContainerStyle={tw`pb-10`} showsVerticalScrollIndicator={false}>
        <View style={tw`mx-4`}>
          {/* Header */}
          <View style={tw`flex-row justify-between items-center`}>
            <Image source={require('@/assets/images/logo-vido.png')} style={tw`w-20 h-20`} />

            <View style={tw`flex-row justify-center gap-4`}>
              <Ionicons name="search" size={24} />
              <Ionicons name="notifications-outline" size={24} />
              <Ionicons name="menu" size={24} />
            </View>
          </View>

          {/* Banner Scroll */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={tw`flex-row gap-4 items-center`}>
              <Image source={require('@/assets/images/ancika.jpg')} style={tw`w-90 h-50 rounded-xl`} resizeMode="stretch" />
              <Image source={require('@/assets/images/dilan.jpg')} style={tw`w-90 h-50 rounded-xl`} resizeMode="stretch" />
              <Image source={require('@/assets/images/PEAKY.png')} style={tw`w-90 h-50 rounded-xl`} resizeMode="stretch" />
            </View>
          </ScrollView>

          {/* Menu */}
          <View style={tw`mt-4`}>
            <View style={tw`flex-row flex-wrap justify-between px-2`}>
              {menuData.map((item, index) => (
                <Menu key={index} icon={item.icon} title={item.title} />
              ))}
            </View>
          </View>

          {/* Section Vidio Originals */}
          <View>
            <Text style={tw`text-2xl font-bold mt-4`}>Vidio Originals</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={tw`flex-row gap-4 items-center mt-5`}>
                <Image source={require('@/assets/images/BilaEsokIbuTiada.jpg')} style={tw`w-60 h-70 rounded-xl`} resizeMode="stretch" />
                <Image source={require('@/assets/images/NantiKitaCerita.jpg')} style={tw`w-60 h-70 rounded-xl`} resizeMode="stretch" />
                <Image source={require('@/assets/images/perayaanmatirasa.jpg')} style={tw`w-60 h-70 rounded-xl`} resizeMode="stretch" />
              </View>
            </ScrollView>
          </View>

          {/* Section Anak */}
          <View>
            <Text style={tw`text-2xl font-bold mt-10`}>Paling Dicari Anak</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={tw`flex-row gap-4 items-center mt-5`}>
                <Image source={require('@/assets/images/BilaEsokIbuTiada.jpg')} style={tw`w-60 h-70 rounded-xl`} resizeMode="stretch" />
                <Image source={require('@/assets/images/NantiKitaCerita.jpg')} style={tw`w-60 h-70 rounded-xl`} resizeMode="stretch" />
                <Image source={require('@/assets/images/perayaanmatirasa.jpg')} style={tw`w-60 h-70 rounded-xl`} resizeMode="stretch" />
              </View>
            </ScrollView>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
