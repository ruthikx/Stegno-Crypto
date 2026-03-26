import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import { Button, ScrollView, Text, TextInput, View } from "react-native";

import { aesEncrypt, rsaEncrypt } from "../utils/crypto";
import { saveAndShare } from "../utils/image";
import { embedLSB } from "../utils/lsb";

/*
  NOTE:
  - Receiver public key is entered manually / pasted
  - Image is modified using LSB
  - Result is a REAL shareable image
*/

export default function Encrypt() {
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null);
  const [receiverPublicKey, setReceiverPublicKey] = useState("");

  // Pick image from gallery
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

  // Encrypt message and hide inside image
  const encryptAndHide = async () => {
    if (!image?.base64) {
      alert("Please select an image");
      return;
    }

    if (!message.trim()) {
      alert("Please enter a secret message");
      return;
    }

    if (!receiverPublicKey.trim()) {
      alert("Please paste receiver public key");
      return;
    }

    try {
      // 1️⃣ AES encrypt message
      const { encryptedMessage, aesKey, iv } = aesEncrypt(message);

      // 2️⃣ RSA encrypt AES key using receiver public key
      const encryptedAESKey = rsaEncrypt(aesKey, receiverPublicKey);

      // 3️⃣ Prepare payload
      const payload = JSON.stringify({
        encryptedMessage,
        encryptedAESKey,
        iv,
      });

      // 4️⃣ Convert base64 image → byte array
      const binary = atob(image.base64);
      const pixels = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        pixels[i] = binary.charCodeAt(i);
      }

      // 5️⃣ Embed payload using LSB
      const stegoPixels = embedLSB(pixels, payload);

      // 6️⃣ Convert back to base64
      let stegoBinary = "";
      for (let i = 0; i < stegoPixels.length; i++) {
        stegoBinary += String.fromCharCode(stegoPixels[i]);
      }
      const stegoBase64 = btoa(stegoBinary);

      // 7️⃣ Save and share stego image
      await saveAndShare(stegoBase64);

      alert("Message encrypted and image shared successfully!");
    } catch (err) {
      console.error(err);
      alert("Encryption failed");
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontWeight: "bold", fontSize: 16 }}>
        Enter Secret Message
      </Text>

      <TextInput
        value={message}
        onChangeText={setMessage}
        placeholder="Type secret message"
        style={{
          borderWidth: 1,
          padding: 10,
          marginVertical: 10,
        }}
        multiline
      />

      <Text style={{ fontWeight: "bold", fontSize: 16 }}>
        Receiver Public Key
      </Text>

      <TextInput
        value={receiverPublicKey}
        onChangeText={setReceiverPublicKey}
        placeholder="Paste receiver public key here"
        style={{
          borderWidth: 1,
          padding: 10,
          marginVertical: 10,
          minHeight: 120,
        }}
        multiline
      />

      <Button title="Pick Image" onPress={pickImage} />

      <View style={{ height: 12 }} />

      <Button
        title="Encrypt & Hide"
        onPress={encryptAndHide}
        disabled={!image || !message || !receiverPublicKey}
      />
    </ScrollView>
  );
}
