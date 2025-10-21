import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import tw from 'twrnc'

const ButtonPrimary = ({title, warnaBtn, rute}) => {
  return (
    <TouchableOpacity style={tw`bg-[#ED203f] px-6 py-5 rounded-lg`} onPress={rute}>
      <Text style={tw`text-white font-bold text-center`}>{title}</Text>
    </TouchableOpacity>
  )
}

export default ButtonPrimary