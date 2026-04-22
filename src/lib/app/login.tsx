import { useState, useEffect } from "react";
import {
  Alert,
  Text,
  TextInput,
  View,
  Pressable,
} from "react-native";

import { auth } from "../firebase";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

export default function Login({ navigation }: any) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUserEmail(u?.email ?? null);
    });
    return unsub;
  }, []);

  async function handleLOGIN() {
    if (!email || !password) {
      Alert.alert("Preencha os campos");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      Alert.alert("Login OK");

      navigation.navigate("ListaUsuarios");

    } catch (error: any) {
      console.log(error);
      Alert.alert("Erro", error.message);
    }
  }

  async function handleLogout() {
    await signOut(auth);
    Alert.alert("Logout OK");
  }

  return (
    <View style={{ marginTop: 50, padding: 10 }}>

      <Text style={{ fontSize: 20 }}>Login</Text>

      <Text>Usuário: {userEmail ?? "nenhum"}</Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        style={{ borderWidth: 1, marginTop: 10, padding: 8 }}
      />

      <TextInput
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{ borderWidth: 1, marginTop: 10, padding: 8 }}
      />

      <Pressable onPress={handleLOGIN}>
        <Text style={{ marginTop: 10 }}>Entrar</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("CriarConta")}>
        <Text style={{ marginTop: 10 }}>Criar Conta</Text>
      </Pressable>

      <Pressable onPress={handleLogout}>
        <Text style={{ marginTop: 10 }}>Logout</Text>
      </Pressable>

    </View>
  );
}