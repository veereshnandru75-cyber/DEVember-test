import { Link,Stack } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";
// import { Link } from "expo-router";

const DayDetailsScreen = () =>{
    return(
        <View>
            <Stack.Screen options={{title:'Day 2: Onboarding'}}/>
            <Text>DayDetailsScreen</Text>
            <Link href ="/days/day2/onBoarding" asChild>
            <Button title="Go To onBoarding" />
            </Link>
        </View>
    )
}
export default DayDetailsScreen;


