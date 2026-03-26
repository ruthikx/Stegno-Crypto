import * as FileSystem from "expo-file-system";
import * as Sharing from "expo-sharing";

export const saveAndShare = async (base64Image) => {
  const path = FileSystem.documentDirectory + "stego.png";
  await FileSystem.writeAsStringAsync(path, base64Image, {
    encoding: FileSystem.EncodingType.Base64,
  });

  await Sharing.shareAsync(path);
};
