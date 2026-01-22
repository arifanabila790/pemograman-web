import { useRouter} from "expo-router";
import { View, Text, Button } from "react-native";

export default function TabOneScreen() {
  const router = useRouter();
  return (
    <View style={{flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#f2f2f2",}}>
      <Text style={{fontSize: 24, marginBottom: 20}}>Ini Halaman Dashboard</Text>
      <Button title="Logout" onPress={() => router.push("/login")} />
    </View>

  )
}