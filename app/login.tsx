import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { auth } from "../firebaseConfig";
import { Ionicons } from "@expo/vector-icons";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const [loading, setIsLoading] = useState(false);
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => { router.replace("/")
        }}
      >
        <Ionicons name="arrow-back" size={24} color="white" />
      </TouchableOpacity>
      <Image
      source={require('../assets/images/background.png')}
      style={styles.background}
      />
      <Image
        source={require("../assets/images/logo-text.jpg")}
        style={styles.img}
      />
      <Text style={styles.title}>Masuk Ke Akun</Text>
      <TextInput
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        placeholder="Email"
      />
      <TextInput
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        placeholder="Password"
      />
      <TouchableOpacity
        style={{ alignSelf: "flex-end", marginRight: 20, marginBottom: 10 }}
        onPress={() => router.replace("/forgotPassword")}
      >
        <Text>Lupa Passoword ?</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          setIsLoading(true);
          signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
              setIsLoading(false);
              const user = userCredential.user;
              alert("Berhasil Login sebagai " + email);
              router.replace("/(tabs)/dashboard");
              console.log(user);
            })
            .catch((error) => {
              setIsLoading(false);
              const errorMessage = error.message;
              alert("Gagal Login: " + errorMessage);
            });
        }}
      >
        {loading ? (
          <ActivityIndicator size="small" color="#FFFFFF" />
        ) : (
          <Text style={styles.text}>Masuk</Text>
        )}
      </TouchableOpacity>

      <Image style={styles.accountImg} source={require("../assets/images/line.jpg")} />

      <View style={styles.account}>
        <TouchableOpacity>
          <Image style={styles.accountImg} source={require("../assets/images/account/logo-google.png")} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Image style={styles.accountImg} source={require("../assets/images/account/logo-fb.png")} />
        </TouchableOpacity>
        <TouchableOpacity>
          <Image style={styles.accountImg} source={require("../assets/images/account/logo-x.png")} />
        </TouchableOpacity>
      </View>
      <Text>
        Tidak Punya Akun?
        <TouchableOpacity onPress={() => router.replace("/register")}>
          <Text style={{ color: "#2900f4ff", marginHorizontal: 2 }}>
            Daftar Sekarang
          </Text>
        </TouchableOpacity>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    
  },
  floatingButton: {
    position: "absolute", 
    top: 50,           
    right: 20,           
    width: 50,
    height: 50,
    borderRadius: 25,     
    backgroundColor: "#5B3AC7",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,         
    zIndex: 999,          
  },
  background: {
    position: 'absolute', 
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: '100%',
    height: '100%',
    zIndex: -1,
  },
  img: {
    width: 150,
    height: 103,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 25,
  },
  input: {
    width: "90%",
    padding: 10,
    borderWidth: 1,
    fontSize: 10,
    borderRadius: 5,
    zIndex: 1000,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#5B3AC7",
    paddingHorizontal: 30,
    paddingVertical: 10,
    width: "90%",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    marginHorizontal: 2,
  },
  text: {
    color: "white",
    fontWeight: "bold",
  },
  account: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  accountImg: {
    borderRadius: 50,
    elevation: 5,
  },
});
