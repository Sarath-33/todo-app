
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.contaner}>
      <Text style={styles.textStyle}>Hello React native.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contaner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "red",
  },
  textStyle:{
    color: "#fff",
    fontSize: 30,
    fontWeight: 700,
  },
  link:{
    color: "#fff",
    marginTop: 20,
    fontSize: 30,
    fontWeight: 500
  }
});
