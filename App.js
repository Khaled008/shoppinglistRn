import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  FlatList,
  Image,
} from "react-native";
import { useState } from "react";
import ShoppingItem from "./components/ShoppingItem";
import ShoppingInput from "./components/ShoppingInput";

export default function App() {
  const [shoppingItems, setShoppingItems] = useState([]);
  const [modalIsVisible, setModalIsVisible] = useState(false);

  function startAddItemHandler() {
    setModalIsVisible(true);
  }

  function endAddItemHandler() {
    setModalIsVisible(false);
  }

  function addItemHandler(text) {
    setShoppingItems((currentItems) => [
      ...currentItems,
      { id: Math.random().toString(), text, checked: false },
    ]);
    endAddItemHandler();
  }

  function clearAllItems() {
    setShoppingItems([]);
  }

  function toggleItem(id) {
    setShoppingItems((currentItems) =>
      currentItems.map((item) => {
        if (item.id === id) {
          return { ...item, checked: !item.checked };
        }
        return item;
      }),
    );
  }
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.title}>Shopping List</Text>
      <Image
        source={require("./assets/shopping.jpg")}
        style={styles.headerImage}
      />

      <FlatList
        data={shoppingItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ShoppingItem
            text={item.text}
            checked={item.checked}
            onToggle={() => toggleItem(item.id)}
          />
        )}
        style={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Oops Your List is Empty!</Text>
            <Text style={styles.emptySubText}>
              Tap "Add Item" to get started
            </Text>
          </View>
        }
      />
      <View style={styles.buttonWrapper}>
        <Pressable style={styles.button} onPress={startAddItemHandler}>
          <Text style={styles.buttonText}>Add Item</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.clearButton]}
          onPress={clearAllItems}
        >
          <Text style={styles.buttonText}> Clear All</Text>
        </Pressable>
      </View>
      <ShoppingInput
        visible={modalIsVisible}
        onAddItem={addItemHandler}
        onCancel={endAddItemHandler}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(217, 229, 241)",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 50,
  },
  title: {
    color: "#000000",
    fontSize: 22,
    fontWeight: "bold",
  },
  list: {
    flex: 1,
    width: "100%",
  },
  buttonWrapper: {
    paddingBottom: 60,
    paddingTop: 12,
    width: "100%",
    paddingHorizontal: 20,
    flexDirection: "row",
    gap: 12,
  },
  button: {
    flex: 1,
    backgroundColor: "#4a90e2",
    borderRadius: 240,
    paddingVertical: 8,
    alignItems: "center",
  },
  clearButton: {
    backgroundColor: "#e24a4a",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  emptyContainer: {
    alignItems: "center",
    marginTop: 100,
    paddingHorizontal: 10,
  },

  emptyText: {
    color: "#4a6fa5",
    fontSize: 24,
    textAlign: "center",
    fontFamily: "sans-serif-condensed",
  },
  emptySubText: {
    color: "#8aabb8",
    fontSize: 16,
    textAlign: "center",
    marginTop: 12,
    fontFamily: "sans-serif-condensed",
  },
  headerImage: {
    width: "90%",
    height: 200,
    marginTop: 10,
    marginBottom: 8,
    borderRadius: 10,
  },
});
