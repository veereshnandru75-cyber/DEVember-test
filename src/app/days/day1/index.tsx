import { Stack } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

const DayDetailsScreen = () =>{
    return(
        <View>
            <Stack.Screen options={{title:"Day 1"}} />
            <Text>DayDetailsScreen</Text>
        </View>
    )
}
export default DayDetailsScreen;


