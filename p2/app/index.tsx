import {
  Button,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <View>
      <View>
        <Text> Photos of the day</Text>
      </View>
      <View style={styles.photosOfTheDay}>
        <Image
          source={{ uri: "https://github.com/Gabriel-v-s.png" }}
          style={{ width: 50, height: 50, borderRadius: "100%" }}
        />
        <Image
          source={{ uri: "https://github.com/lenyon.png" }}
          style={{ width: 50, height: 50, borderRadius: "100%" }}
        />
        <Image
          source={{ uri: "https://github.com/YuriFR1.png" }}
          style={{ width: 50, height: 50, borderRadius: "100%" }}
        />
        <Image
          source={{ uri: "https://github.com/feeeazy.png" }}
          style={{ width: 50, height: 50, borderRadius: "100%" }}
        />
      </View>

      <View>
        <TextInput
          placeholder="Digite o que deseja buscar..."
          style={{ textAlign: "center" }}
        ></TextInput>
      </View>

      <View style={styles.photosOfTheDay}>
        <Pressable style={styles.buttonDate}>
          <Text style={{ color: "#fff" }}>2021</Text>
        </Pressable>
        <Pressable style={styles.buttonDate}>
          <Text>2022</Text>
        </Pressable>
        <Pressable style={styles.buttonDate}>
          <Text>2023</Text>
        </Pressable>
        <Pressable style={styles.buttonDate}>
          <Text>2024</Text>
        </Pressable>
        <Pressable style={styles.buttonDate}>
          <Text>2025</Text>
        </Pressable>
      </View>

      <View>
        <Text>
          2025 - Aqui vai pegar o botao que foi clicado e colocar o titulo
          daquele ano
        </Text>
        <View style={styles.photosOfTheDay}>
          <Image
            source={{ uri: "https://github.com/devenzonascimento.png" }}
            style={{ width: 75, height: 50 }}
          />
          <Image
            source={{ uri: "https://github.com/devenzonascimento.png" }}
            style={{ width: 75, height: 50 }}
          />
          <Image
            source={{ uri: "https://github.com/devenzonascimento.png" }}
            style={{ width: 75, height: 50 }}
          />
        </View>
      </View>

      <View
        style={{
          display: "flex",
          flexDirection: "row",
          borderBlockColor: "#000",
          backgroundColor: "yellow",
          gap: 4,
          justifyContent: "space-around",
        }}
      >
        <Text>japones</Text>
        <Text>africa</Text>
        <Text>Ceara</Text>
        <Text>Hashira</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  photosOfTheDay: {
    backgroundColor: "#000",
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    margin: 32,
    padding: 32,
    borderRadius: 4,
    borderBlockColor: "#000",
    flexWrap: "wrap",
    maxHeight: 100,
  },
  buttonDate: {
    textAlign: "center",
    backgroundColor: "cyan",
    borderRadius: 4,
    padding: 8,
  },
});
