import { View, Text, TextInput } from 'react-native'
import React from 'react'
import ButtonSosmed from '@/components/ButtonSosmed'
import tw from 'twrnc'
import ButtonPrimary from '@/components/ButtonPrimary'
import { useRouter } from 'expo-router'
const signin = () => {

    const navigation = useRouter()
    
  return (
    <View>
       <Text style={tw`font-bold text-xl text-center mt-20`}>Sign in to Vidio for free!</Text>
       <Text style={tw`text-gray-400 text-lg text-center mt-2`}>Get content recommendations and download your favorite videos to watch everytime</Text>

      <View style={tw`flex flex-col bg-white px-4 py-3 mx-4 rounded-xl shadow-md gap-4 mt-15`}>
      <TextInput placeholder='Username' />
      </View>

      <View style={tw`flex flex-col bg-white px-4 py-3 mx-4 rounded-xl shadow-md gap-4 mt-4`}>
      <TextInput placeholder='Password' />
      </View>
    
      <View style={tw`flex flex-row justify-between mt-4 mx-5`}>
        <Text style={tw`font-bold text-lg text-gray-400`}>Remamber Me</Text>
        <Text style={tw`font-bold text-lg text-gray-400`}>Forgot Password?</Text>
      </View>
      
      <View style={tw`justify-center py-9 mt-2 mx-4 rounded-xl`}>
        <ButtonPrimary title="Sign In" warnaBtn="[#ED203F]" rute={() => navigation.navigate('/(tabs)/home')} />
      </View>

      <View style={tw`flex flex-row justify-center`}>
        <Text style={tw`font-bold text-lg text-gray-400`}>or sign in with</Text>
      </View>
      <View style={tw`flex flex-row justify-center gap-4 mt-10`}>
      <ButtonSosmed icon={'logo-apple'} />
      <ButtonSosmed icon={'logo-google'} />
      <ButtonSosmed icon={'logo-facebook'} />
      </View>

      <View style={tw`flex flex-row justify-center mt-10`}>
        <Text style={tw`font-bold text-lg text-gray-400`}>Already have an account?</Text>
        <Text style={tw`font-bold text-lg text-blue-500`} onPress={() => navigation.navigate('/auth/signup')}>Sign Up</Text>
      </View>

      
    </View>
  )
}

export default signin