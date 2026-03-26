import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Button, ScrollView, Text, TextInput, View } from "react-native";

import { aesDecrypt, rsaDecrypt } from "../utils/crypto";
import { extractLSB } from "../utils/lsb";

/*
  FLOW:
  1. User selects stego image
  2. Payload is extracted using LSB
  3. AES key is decrypted using PRIVATE KEY
  4. Message is decrypted using AES
*/

export default function Decrypt() {
  const [privateKey, setPrivateKey] = useState("");
  const [image, setImage] = useState(null);

  // Pick stego image
  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 1,
    });

    if (!res.canceled) {
      setImage(res.assets[0]);
    }
  };

  // Extract and decrypt message
  const decryptMessage = async () => {
    if (!image?.base64) {
      alert("Please select the stego image");
      return;
    }

    if (!privateKey.trim()) {
      alert("Please paste your private key");
      return;
    }

    try {
      // 1️⃣ Convert base64 → byte array
      const binary = atob(image.base64);
      const pixels = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        pixels[i] = binary.charCodeAt(i);
      }

      // 2️⃣ Extract payload using LSB
      const extractedText = extractLSB(pixels);

      // 3️⃣ Parse JSON payload
      const payloadStart = extractedText.indexOf("{");
      const payloadEnd = extractedText.lastIndexOf("}") + 1;

      if (payloadStart === -1 || payloadEnd === -1) {
        alert("No hidden message found in image");
        return;
      }

      const payload = JSON.parse(
        extractedText.slice(payloadStart, payloadEnd)
      );

      const { encryptedMessage, encryptedAESKey, iv } = payload;

      // 4️⃣ RSA decrypt AES key using PRIVATE KEY
      const aesKey = rsaDecrypt(encryptedAESKey, privateKey);

      // 5️⃣ AES decrypt message
      const message = aesDecrypt(encryptedMessage, aesKey, iv);

      alert("Decrypted Message:\n\n" + message);
    } catch (err) {
      console.error(err);
      alert("Decryption failed. Invalid key or image.");
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontWeight: "bold", fontSize: 16 }}>
        Receiver Private Key
      </Text>

      <TextInput
        value={privateKey}
        onChangeText={setPrivateKey}
        placeholder="Paste your private key here"
        style={{
          borderWidth: 1,
          padding: 10,
          marginVertical: 10,
          minHeight: 120,
        }}
        multiline
      />

      <Button title="Pick Stego Image" onPress={pickImage} />

      <View style={{ height: 12 }} />

      <Button
        title="Decrypt Message"
        onPress={decryptMessage}
        disabled={!image || !privateKey}
      />
    </ScrollView>
  );
}
