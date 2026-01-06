import { View, Text, Button, TextInput } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function index() {
  const router = useRouter()
  const [side, setSide] = useState(0)
  const [area, setArea] = useState(0)

  function CalArea() {
    var result = side * side
    setArea(result)
  }
  return (
    <SafeAreaView style={{ gap: 10, justifyContent: "center", flex: 1,padding:20,backgroundColor:"Pink" }}>
      <View style={{ alignItems: "center" }}>
        <Text>คำนวณพื้นที่สี่เหลี่ยมจัตุรัส</Text>
        <Text>ขนาดของด้าน : {side},พื้นที่สี่เหลี่ยมจัตุรัส :{area}</Text>
      </View>

      <TextInput
        style={{ borderWidth: 1 }}
        placeholder='กรอกขนาดของด้าน'
        value={side.toString()}
        onChangeText={(e) => setSide(Number(e))} />
      <Button title='คำนวณ' onPress={() => CalArea()}   color="#191970"/>
      <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")}  color="#191970"/>
    </SafeAreaView>
  )
}