import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Index() {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<any>(null);

  const API_KEY = "0c08357be19ae67513d13e072f17aab1";

  const getWeather = async () => {
    if (!city) return;
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      if (data.cod === 200) {
        setWeather(data);
      } else {
        setWeather(null);
        alert("City not found!");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <LinearGradient colors={["#4facfe", "#00f2fe"]} style={styles.container}>
      <KeyboardAvoidingView
        style={styles.inner}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <Text style={styles.title}>🌤️ Weather App</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter a city..."
          placeholderTextColor="#aaa"
          value={city}
          onChangeText={setCity}
        />

        <TouchableOpacity style={styles.button} onPress={getWeather}>
          <Text style={styles.buttonText}>Get Weather</Text>
        </TouchableOpacity>

        {weather && (
          <View style={styles.card}>
            <Text style={styles.city}>{weather.name}</Text>
            <Image
              style={styles.icon}
              source={{
                uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`,
              }}
            />
            <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
            <Text style={styles.desc}>
              {weather.weather[0].description.toUpperCase()}
            </Text>
          </View>
        )}
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inner: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
    marginBottom: 25,
  },
  input: {
    width: "100%",
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    backgroundColor: "white",
    marginBottom: 15,
    textAlign: "center",
  },
  button: {
    backgroundColor: "#0066ff",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  card: {
    marginTop: 30,
    padding: 25,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    width: "90%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  city: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  temp: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#ff5733",
  },
  desc: {
    fontSize: 18,
    marginTop: 5,
    color: "#555",
  },
  icon: {
    width: 120,
    height: 120,
  },
});
