import { View, Text } from 'react-native'
import React from 'react'
import tw from 'twrnc'
import { Ionicons } from '@expo/vector-icons'
const Menu = ({icon,title}) => {

   

  return (
    <View style={tw`flex justify-center items-center`}>
    <View style={tw`rounded-full justify-center items-center w-15 h-15 bg-neutral-300 border border-neutral-400`}>
      <Ionicons name={icon} size={40} color="black" />
    </View>
    <Text style={tw`text-center text-sm mt-2`}>{title}</Text>
    </View>
  )
}

export default Menu