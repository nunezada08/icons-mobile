import { StatusBar } from "react-native";
import { StyleSheet, Text, View, Image } from "react-native";
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image style={styles.imagemLogo} source={require('./assets/nunes.png')}/>
        <Text style={styles.profissao}>DEV Junior</Text>
        <Text>Full Stack Developer</Text>
        <View style={styles.icons}>
          <FontAwesome name="github" size={43} color="black" />
          <FontAwesome name="linkedin-square" size={43} color="black" />
          <FontAwesome name="envelope" size={40} color="black" />
        </View>

      </View>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2e2536",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  card: {
    marginTop: 110,
    width: 290,
    height: 340,
    borderRadius: 20,
    gap: 5,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  profissao: {
    fontWeight: 'bold',
    fontSize: 25,
  },
  icons: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 30,
  },
  imagemLogo: {
    width: 130,
    height: 130,
    borderRadius: 100,
  }
});
