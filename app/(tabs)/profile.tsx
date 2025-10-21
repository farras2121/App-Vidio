import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import tw from 'twrnc';

const Profile = () => {
  return (
    <ScrollView style={tw`flex-1 bg-white`}>
      {/* Header Profile */}
      <View style={tw`items-center mt-10`}>
        <Image
          source={require('@/assets/images/PasFotoFarras.jpg')} // Ganti dengan foto profil lokal kamu
          style={tw`w-30 h-30 rounded-full border-4 border-blue-500`}
        />
        <Text style={tw`text-2xl font-bold text-black mt-3`}>Farras Ghalyandra</Text>
        <Text style={tw`text-gray-500 mt-1`}>@farrasghalyandra</Text>
      </View>

      {/* Statistik Akun */}
      <View style={tw`flex-row justify-around mt-6`}>
        <View style={tw`items-center`}>
          <Text style={tw`text-xl font-bold text-black`}>24</Text>
          <Text style={tw`text-gray-500`}>Video</Text>
        </View>
        <View style={tw`items-center`}>
          <Text style={tw`text-xl font-bold text-black`}>1.2K</Text>
          <Text style={tw`text-gray-500`}>Pengikut</Text>
        </View>
        <View style={tw`items-center`}>
          <Text style={tw`text-xl font-bold text-black`}>180</Text>
          <Text style={tw`text-gray-500`}>Mengikuti</Text>
        </View>
      </View>

      {/* Tombol Edit */}
      <View style={tw`items-center mt-6`}>
        <TouchableOpacity style={tw`bg-blue-600 px-6 py-2 rounded-full`}>
          <Text style={tw`text-white font-semibold`}>Edit Profil</Text>
        </TouchableOpacity>
      </View>

      {/* Menu Akun */}
      <View style={tw`mt-8 mx-6`}>
        <TouchableOpacity style={tw`flex-row items-center py-4 border-b border-gray-200`}>
          <Ionicons name="settings-outline" size={22} color="#555" />
          <Text style={tw`ml-3 text-base text-black`}>Pengaturan Akun</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`flex-row items-center py-4 border-b border-gray-200`}>
          <Ionicons name="cloud-download-outline" size={22} color="#555" />
          <Text style={tw`ml-3 text-base text-black`}>Unduhan Saya</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`flex-row items-center py-4 border-b border-gray-200`}>
          <Ionicons name="time-outline" size={22} color="#555" />
          <Text style={tw`ml-3 text-base text-black`}>Riwayat Tontonan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`flex-row items-center py-4 border-b border-gray-200`}>
          <Ionicons name="help-circle-outline" size={22} color="#555" />
          <Text style={tw`ml-3 text-base text-black`}>Pusat Bantuan</Text>
        </TouchableOpacity>

        <TouchableOpacity style={tw`flex-row items-center py-4`}>
          <Ionicons name="log-out-outline" size={22} color="#e63946" />
          <Text style={tw`ml-3 text-base text-red-600 font-semibold`}>Keluar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Profile;
