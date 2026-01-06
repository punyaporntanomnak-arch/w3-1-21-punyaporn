import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import cal from './Cal'
import cal2 from './Cal2'
export default function index() {

    const router = useRouter()

  return (

    <View style={{flex:1,justifyContent:"center",alignItems:"center",gap:20}}>
      <Text style={{fontSize:30}}>หน้าหลัก</Text>

      <Button title='หน้าคำนวนพื้นที่สี่เหลี่ยมจุตรัส' onPress={() => router.navigate("/Cal")}/>
    
      <Button title='กิโลกรัมเป็นปอนด์' onPress={() => router.navigate("/Cal2")}/>
    </View>
  )
}