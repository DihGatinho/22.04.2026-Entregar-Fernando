import { useEffect, useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from "react-native";

import { db, auth } from "../firebase";
import {
  collection,
  getDocs,
  query,
  where
} from "firebase/firestore";

type User = {
  id: string;
  nome: string;
  email: string;
};

export default function ListaUsuarios({ navigation }: any) {
  const [users, setUsers] = useState<User[]>([]);

  async function carregarUsuarios() {
    const user = auth.currentUser;

    if (!user) return;

    const q = query(
      collection(db, "users"),
      where("uid", "==", user.uid)
    );

    const snapshot = await getDocs(q);

    const lista = snapshot.docs.map(doc => ({
      id: doc.id,
      nome: doc.data().nome ?? "",
      email: doc.data().email ?? ""
    }));

    setUsers(lista);
  }

  useEffect(() => {
    carregarUsuarios();
  }, []);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, marginTop: 25 }}
      behavior={Platform.select({ ios: "padding", android: "height" })}
    >
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>

        <Text style={{ fontSize: 22, fontWeight: "700" }}>
          Meus Dados 👤
        </Text>

        {users.map((user) => (
          <View key={user.id}>
            <Text>Nome: {user.nome}</Text>
            <Text>Email: {user.email}</Text>
          </View>
        ))}

        <Pressable onPress={() => navigation.navigate("CadastroUsuario")}>
          <Text>Editar / Completar</Text>
        </Pressable>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}