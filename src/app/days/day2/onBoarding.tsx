// import { Stack } from 'expo-router'
import {Text, View, StyleSheet,SafeAreaView, Pressable } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Link, router, Stack} from 'expo-router';
import React,{ useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureDetector, Gesture, Directions } from 'react-native-gesture-handler';
import  Animated,{ FadeIn, FadeOut, BounceInRight, BounceOutLeft } from 'react-native-reanimated';

const onboardingSteps=[
    {
    icon:"snowflake",
    title:"Welcome to @Devember",
    description:"1Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse nihil consequuntur, non veniam id odit ste, ab.",
    },
    {
    icon:"people-arrows",
    title:"Learn and grow together",
    description:"2Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse nihil consequuntur, non veniam id odit ste, ab.",
    },
    {
    icon:"book-reader",
    title:"Education for Children",
    description:"3Lorem ipsum dolor sit, amet consectetur adipisicing elit. Esse nihil consequuntur, non veniam id odit ste, ab.",
    }
];


export default function OnboardingScreen(){
    const [screenIndex, setScreenIndex] = useState(0);
    const data = onboardingSteps[screenIndex];

    // ✅ Define first
    const endOnboarding = () => {
        setScreenIndex(0);
        router.back();
    };

    const onContinue = () => {
        const isLastScreen = screenIndex == onboardingSteps.length -1;
        if(isLastScreen) {
            endOnboarding(); 
        } else {
            setScreenIndex(screenIndex+1);
        }
    };

    const onBack = () => {
        const isFirstScreen = screenIndex === 0;
        if(isFirstScreen) {
            endOnboarding(); 
        } else {
            setScreenIndex(screenIndex-1);
        }
    };

    const swipes = Gesture.Simultaneous(
        Gesture.Fling().direction(Directions.RIGHT).onEnd(onBack),
        Gesture.Fling().direction(Directions.LEFT).onEnd(onContinue)
    );

    return (
        <SafeAreaView style={styles.page}>
            <Stack.Screen options={{headerShown: false}}/>
            <StatusBar style="light" />

            <View style={styles.stepIndicatorContainer}>
                {onboardingSteps.map((step, index) => (
                    <View 
                        key={index} // ✅ Add key to fix warning
                        style={[
                            styles.stepIndicator,
                            {backgroundColor: index === screenIndex ? "red" :"gray"},
                        ]}
                    />
                ))}
            </View>

            <GestureDetector gesture={swipes}>
                <Animated.View 
                entering={BounceInRight} 
                exiting={BounceOutLeft} 
                style={styles.pageContent}
                key={screenIndex}
                > <Animated.View entering={FadeIn} exiting={FadeOut}>
                    <FontAwesome5 
                        style={styles.image}
                        name={data.icon}
                        size={100} 
                        color="#CEF202" 
                    />
                    </Animated.View>
                    <View style={styles.footer}>
                        <Animated.Text style={styles.title}>{data.title}</Animated.Text>
                        <Text style={styles.description}>{data.description}</Text>

                        <View style={styles.buttonsRow}>
                            <Text onPress={endOnboarding} style={styles.buttonText}>Skip</Text>

                            <Pressable onPress={onContinue} style={styles.button}>
                                <Text style={styles.buttonText}>Continue</Text>
                            </Pressable>
                        </View>
                    </View>
                </Animated.View>
            </GestureDetector>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    page :{
        // alignItems:"center",
        justifyContent:"center",
        flex:1,
        backgroundColor:"#15141A",
        
    },
     pageContent:{
        padding:20,
        flex:1,
        backgroundColor:"",
    },
    title:{
        color:"#FDFDFD",
        fontSize:50,
        fontFamily:"InterBlack",
        letterSpacing:1.3,
        marginVertical:10,

    },
    description:{
        color:"gray",
        fontSize:20,
        fontFamily:"Inter",
        lineHeight:28,
    },
    image:{
       alignSelf:"center" ,
       margin:20,
       marginTop:30,
       
    },
    footer:{
        marginTop:"auto" 
    },
    button:{
        backgroundColor:"#302E38",
        borderRadius:50,
        alignItems:"center",
        flex:1,
    },
    buttonsRow:{
        marginTop:20,
        flexDirection:"row",
        alignItems:"center",
        gap:20,
    },
    buttonText:{
        color:"#FDFDFD",
        fontFamily:"InterSemi",
        fontSize:16,
        padding:15,
    },
    stepIndicator:{
        flex:1,
        height:3,
        backgroundColor:"gray",
        margin:5,
        borderRadius:10,
    },
    stepIndicatorContainer:{
        flex:1,
        flexDirection:"row",
        marginHorizontal:15,
        gap:5,
    }

   
})