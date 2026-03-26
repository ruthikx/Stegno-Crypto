import { Buffer } from "buffer";
import { useRouter } from "expo-router";
import { Button, View } from "react-native";
global.Buffer = Buffer;

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ padding: 40 }}>
      <Button title="Encrypt Message" onPress={() => router.push("/encrypt")} />
      <Button title="Decrypt Message" onPress={() => router.push("/decrypt")} />
    </View>
  );
}
