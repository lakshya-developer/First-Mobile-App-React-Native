import {
  Button,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React, { useState } from "react";
import Loading from "@/components/Loading";

const settings = () => {
  const [username, setUsername] = useState("");
  const [randomRepoName, setRandomRepoName] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchRepo = () => {
    console.log(username);
    setLoading(true);
    setTimeout(() => {
      fetch(`https://api.github.com/users/${username}/repos`)
        .then((res) => res.json())
        .then((data) => {
          setRandomRepoName(data[Math.floor(Math.random() * data.length)].name);
          setLoading(false);
        })
        .catch((error) => console.log(error));
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <Text>settings</Text>
      <TextInput
        value={username}
        onChangeText={setUsername}
        style={styles.input}
        placeholderTextColor="#9CA3AF"
        placeholder="Enter your github username:"
      />
      <Pressable
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#1D4ED8" : "#2563EB",
          padding: 14,
          borderRadius: 8,
          alignItems: "center",
        })}
        onPress={fetchRepo}
      >
        <Text style={{ color: "#fff", fontWeight: "600" }}>Fetch Repo</Text>
      </Pressable>
      <Text style={styles.display}>
        Random Repo: {loading ? <Loading size={20} /> : randomRepoName}
      </Text>
    </View>
  );
};

export default settings;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    width: 200,
    color: "black",
    borderWidth: 1,
    borderColor: "#555",
    borderRadius: 10,
    padding: 10,
    margin: 10,
  },
  button: {
    color: "black",
    borderWidth: 1,
    borderColor: "#555",
    borderRadius: 10,
    padding: 10,
    margin: 10,
  },
  display: {
    color: "black",
    padding: 10,
    margin: 10,
    fontSize: 20,
  },
});
