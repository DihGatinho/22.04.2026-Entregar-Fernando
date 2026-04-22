import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from "react-native";

import { db, auth } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

export default function CadastroUsuario({ navigation }: any) {
  const [nome, setNome] = useState("");

  async function handleSalvar() {
    if (!nome) {
      Alert.alert("Digite o nome");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      Alert.alert("Usuário não logado");
      return;
    }

    try {
      await addDoc(collection(db, "users"), {
        nome,
        email: user.email,
        uid: user.uid,
        createdAt: serverTimestamp()
      });

      setNome("");
      Alert.alert("Dados salvos!");
    } catch (error) {
      console.log(error);
      Alert.alert("Erro ao salvar");
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, marginTop: 25 }}
      behavior={Platform.select({ ios: "padding", android: "height" })}
    >
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        
        <Text style={{ fontSize: 22, fontWeight: "700" }}>
          Completar Cadastro 👤
        </Text>

        <TextInput
          placeholder="Nome"
          value={nome}
          onChangeText={setNome}
          style={{ borderWidth: 1, borderRadius: 10, padding: 10 }}
        />

        <Pressable onPress={handleSalvar}>
          <Text>Salvar</Text>
        </Pressable>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}