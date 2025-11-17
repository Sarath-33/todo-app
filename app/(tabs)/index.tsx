
import useTheme from "@/hooks/useTheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  const {toggleDarkMode} = useTheme()
  return (
    <View style={styles.container}>
      <Text>Hello React native from android hoo hoo.</Text>
      <TouchableOpacity onPress={toggleDarkMode} style={styles.button}>
        <Text style={styles.text}>Toggle the mode</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  button:{
    marginTop: 40,
    backgroundColor: "grey",
    borderRadius: 5,
    width: 150,
    height: 50,
   
  },
  text:{
    color: "#fff",
    fontSize: 14,
    fontWeight: 300,
    textAlign: "center",
    padding: 15,
  }
});
