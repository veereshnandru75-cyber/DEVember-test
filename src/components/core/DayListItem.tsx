import { Text, View, StyleSheet, Pressable } from "react-native";
import {Link} from 'expo-router'
import {Stack} from "expo-router";

type DayListItemProps = {
  day: number;
};

export default function DayListItem({ day }: DayListItemProps) {
  return (
    <Link href={`/days/day${day}`} asChild >
    
    <Pressable style={styles.Box}>
      <Text style={styles.Text}>{day}</Text>
    </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  Box: {
    backgroundColor: "#f9ede3",
    flex: 1,
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#9b4521",
    borderRadius: 10,
  },
  Text: {
    color: "#9b4521",
    fontSize: 50,
    fontFamily: "AmaticBold", // 👈 make sure you load this in HomeScreen
  },
});