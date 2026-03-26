import { Buffer } from "buffer";
import crypto from "react-native-quick-crypto";

export const aesEncrypt = (message) => {
  const key = crypto.randomBytes(32);
  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  let encrypted = cipher.update(message, "utf8", "base64");
  encrypted += cipher.final("base64");

  return {
    encryptedMessage: encrypted,
    aesKey: key.toString("base64"),
    iv: iv.toString("base64"),
  };
};

export const aesDecrypt = (cipherText, key, iv) => {
  const decipher = crypto.createDecipheriv(
    "aes-256-cbc",
    Buffer.from(key, "base64"),
    Buffer.from(iv, "base64")
  );

  let decrypted = decipher.update(cipherText, "base64", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
};

export const rsaEncrypt = (data, publicKey) => {
  return crypto.publicEncrypt(publicKey, Buffer.from(data)).toString("base64");
};

export const rsaDecrypt = (data, privateKey) => {
  return crypto.privateDecrypt(privateKey, Buffer.from(data, "base64")).toString();
};
