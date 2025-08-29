import { Text, View, StyleSheet } from "react-native"

type DayListItem = {
    day: number;
}
 export default function DayListItem({day} : DayListItem){
    // console.log(props)
    return (
    <View style={styles.Box}>
        <Text style={styles.Text}>{day}</Text>   
    </View>
    );
}
const styles = StyleSheet.create({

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
    fontFamily:'AmaticBold',
  },
});