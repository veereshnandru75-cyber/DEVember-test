import { StatusBar } from 'expo-status-bar';
import {ImageBackground, StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import DayListItem from '../../src/components/core/DayListItem';
import { useFonts, Inter_900Black } from '@expo-google-fonts/inter';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import{AmaticSC_400Regular, AmaticSC_700Bold} from '@expo-google-fonts/amatic-sc'

SplashScreen.preventAutoHideAsync();



const days = [...Array(24)].map((val, index) => index + 1 );
console.log(days);

export default function App() {
const [fontsLoaded,fontError] =useFonts({
  Inter:Inter_900Black,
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
  
  return (
    <View style={styles.container}>
      

    {/* {days.map((day) => (
<View style={styles.Box}>
        <Text style={styles.Text}>1</Text>
        
      </View>
    ))} */}

    {/* instead of above code we can say that is for loop. */}

      <FlatList 
      data={days}
      contentContainerStyle={styles.content}
      columnWrapperStyle={styles.column}
      numColumns={2}
      renderItem={ ({item}) => <DayListItem day={item} />}
      // horizontal
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    // alignItems: 'center',
    // justifyContent: 'center',
    // gap:20,
  },

  content:{
    backgroundColor:'#fff',
    gap:10,
  },

  Box:{
backgroundColor:"#f9ede3",

flex:1,
aspectRatio:1,
justifyContent:"center",
alignItems:"center",
borderWidth: StyleSheet.hairlineWidth,
borderColor:"#9b4521",
borderRadius:10,
  },


  Text:{
    color:"#9b4521",
    fontSize:50,
    
  },

  column :{
    gap:10,
    padding:10,
  }


});
