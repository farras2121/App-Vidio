import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  const handlePress = () => {
    router.replace('/auth/signin');
  };

  return (
    <View style={styles.container}>
      {/* Logo Lokal */}
      <Image
        source={require('@/assets/images/logo-vido.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Judul & Deskripsi */}
      <Text style={styles.title}>Selamat Datang di Vidio Clone</Text>
      <Text style={styles.subtitle}>
        Nikmati berbagai video menarik setiap hari, langsung dari genggamanmu.
      </Text>

      {/* Tombol Masuk */}
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>🎬 Masuk Sekarang</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000ff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 180,
    height: 100,
    marginBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#E50914',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#ffffffff',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#E50914',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
