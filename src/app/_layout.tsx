import { Stack } from "expo-router";
import { useFonts, Inter_900Black, Inter_600SemiBold, Inter_700Bold, Inter_400Regular } from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import{AmaticSC_400Regular, AmaticSC_700Bold} from '@expo-google-fonts/amatic-sc'
import { GestureDetector, Gesture, GestureHandlerRootView } from 'react-native-gesture-handler';


SplashScreen.preventAutoHideAsync();

export default function RootLayout(){
    const [fontsLoaded,fontError] =useFonts({
      Inter:Inter_400Regular,
      InterSemi:Inter_600SemiBold,
      InterBold:Inter_900Black,
      Amatic: AmaticSC_400Regular,
      AmaticBold: AmaticSC_700Bold,
    });
    
    useEffect(() =>{
    
    },[fontsLoaded,fontError]
    )
    
    if (fontsLoaded || fontError) {
    SplashScreen.hideAsync();
    }
    
    if (!fontsLoaded && !fontError) {
    return null;
    }

    return  (
      <GestureHandlerRootView style={{flex:1}}>
    <Stack screenOptions={{}}>
        <Stack.Screen  name="index" options={{title:'DEVember'}}/>
    </Stack>
    </GestureHandlerRootView>
    );
};

