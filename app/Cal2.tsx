import { View, Text, Button, TextInput, StyleSheet, Alert } from 'react-native';
import  { useState } from 'react';
import  React from 'react';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Cal2() {
    const router = useRouter()
    const [kg, setKg] = useState(0);
    const [lb, setLb] = useState(0);

    function CalArea() {
        var result = kg / 0.4536
        setLb(result)
    }
    return (
    <SafeAreaView style={{gap:10,justifyContent:"center",flex:1,padding:20,backgroundColor:"Pink"}}>
        <View style={{alignItems:"center"}}>
        <Text >แปลงกิโลกรัมเป็นปอนด์</Text>
        <Text >น้ำหนักในกิโลกรัม : {kg}, น้ำหนักในปอนด์ : {lb}</Text>
        </View>

        <TextInput
            style={{ borderWidth: 1 }}
            placeholder="กรอกน้ำหนัก (กิโลกรัม)"
            
            onChangeText={(e) => setKg(Number(e))} />
       

        <Button title="แปลงเป็นปอนด์" onPress={() => CalArea()} color="#191970"/>
        <Button title="กลับหน้าหลัก" onPress={() => router.navigate("/")}color="#191970" />

    </SafeAreaView>
);
}



