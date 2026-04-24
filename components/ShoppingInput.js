import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

function ShoppingInput({ visible, onAddItem, onCancel }) {
  const [enteredText, setEnteredText] = useState("");

  function handleAdd() {
    if (enteredText.trim() === "") return;
    onAddItem(enteredText);
    setEnteredText("");
  }

  function handleCancel() {
    onCancel();
    setEnteredText("");
  }

  return (
    <Modal visible={visible} animationType="slide" transparent={true}>
      <View style={styles.backdrop}>
        <View style={styles.container}>
          <TextInput
            style={styles.input}
            placeholder='Add your item...'
            placeholderTextColor='#ccc '
            value={enteredText}
            onChangeText={setEnteredText}
          />
          <View style={styles.buttons}>
            <Pressable style={styles.button} onPress={handleCancel}>
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
            <Pressable style={[styles.button, styles.addButton]} onPress={handleAdd}>
              <Text style={[styles.buttonText, styles.addButtonText]}>Add Item</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  container: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    gap: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  buttonText: {
    fontSize: 15,
    color: "#333",
  },
  addButton: {
    backgroundColor: "#5c6bc0",
    borderColor: "#5c6bc0",
  },
  addButtonText: {
    color: "#fff",
  },
});

export default ShoppingInput;
