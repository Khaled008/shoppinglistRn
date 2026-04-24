import { Pressable, StyleSheet, Text } from "react-native";

export default function ShoppingItem({ text, checked, onToggle }) {
  return (
    <Pressable
      style={[styles.card, checked && styles.cardChecked]}
      onPress={onToggle}
    >
      <Text style={[styles.text, checked && styles.textChecked]}>{text}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginHorizontal: 20,
    marginVertical: 10,
    width: "90%",
    alignSelf: "center",
  },
  cardChecked: {
    backgroundColor: "#edd7d4",
  },
  text: {
    fontSize: 18,
    color: "#202f53",
    fontWeight: "bold",
    
  },
  textChecked: {
    textDecorationLine: "line-through",
    color: "#f51717",
  },
});
