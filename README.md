# steganoApp

A React Native/Expo mobile prototype for encrypting a text message and hiding the encrypted payload inside an image.

## Problem It Solves

Encrypted messages protect the content, but they still look like encrypted messages when shared. This app combines cryptography with simple image steganography so a sender can place an encrypted message payload into an image and share that generated image with a receiver.

The project is designed as an on-device academic/prototype workflow: no backend, no accounts, and no database are involved.

## Key Features

- Home screen with navigation to separate encrypt and decrypt flows.
- Image selection from the device gallery using `expo-image-picker`.
- Message encryption with AES-256-CBC using a random 32-byte key and 16-byte IV.
- AES key wrapping with RSA public-key encryption through `react-native-quick-crypto`.
- JSON payload creation with `encryptedMessage`, `encryptedAESKey`, and `iv`.
- Least-significant-bit embedding of payload bits into the selected image byte array.
- Stego image writing to Expo's document directory as `stego.png`.
- Native share sheet launch through `expo-sharing`.
- Decryption flow that extracts the payload, RSA-decrypts the AES key, and AES-decrypts the message.
- RSA-2048 key generation helper in `utils/keys.js` for future UI integration.

## Tech Stack

- Expo SDK 54 with `expo-router`
- React 19 and React Native 0.81
- JavaScript for the active app screens and utilities
- TypeScript-enabled Expo scaffold for reusable components, hooks, and config
- `react-native-quick-crypto` for AES/RSA crypto operations
- `buffer` for Node-style binary buffers
- `expo-image-picker` for gallery image selection
- `expo-file-system` for writing the generated image file
- `expo-sharing` for opening the native share sheet
- `eslint-config-expo` and TypeScript for project tooling

## Folder Structure

```text
.
+-- app/                 # Expo Router screens: home, encrypt, and decrypt
+-- assets/images/       # App icons, splash image, favicon, and starter image assets
+-- components/          # Expo starter UI components; not central to the current steganography flow
+-- constants/           # Theme constants used by starter components
+-- hooks/               # Theme/color-scheme hooks used by starter components
+-- scripts/             # Expo reset script; destructive helper for creating a blank app scaffold
+-- utils/               # Core crypto, key, image-save/share, and LSB steganography helpers
+-- app.json             # Expo app metadata, plugins, and platform settings
+-- metro.config.js      # Metro aliases for `crypto` and `buffer`
+-- package.json         # npm scripts and runtime/dev dependencies
+-- tsconfig.json        # Expo TypeScript config and `@/*` path alias
```

## Setup & Installation

1. Clone the repository.

   ```bash
   git clone <repo-url>
   cd steganoApp
   ```

2. Install dependencies.

   ```bash
   npm install
   ```

3. Start the Expo development server.

   ```bash
   npm run start
   ```

4. Open the app on a target platform.

   ```bash
   npm run android
   npm run ios
   npm run web
   ```

No environment variables are required by the current code.

Because the app imports `react-native-quick-crypto`, running the full crypto flow may require a native development build or emulator/device build that includes that native module. The repository does not currently include generated `ios/` or `android/` folders, and it does not include `expo-dev-client`.

Useful validation command:

```bash
npm run lint
```

This command was checked against the current repository and completed successfully.

## Usage

This project does not expose HTTP API endpoints. The main user-facing routes are Expo Router screens:

| Route | Purpose |
| --- | --- |
| `/` | Home screen with Encrypt Message and Decrypt Message buttons |
| `/encrypt` | Pick an image, enter a secret message, paste the receiver public key, embed/share the encrypted payload |
| `/decrypt` | Pick a stego image, paste the receiver private key, extract/decrypt the hidden message |

Core utility usage:

```js
const { encryptedMessage, aesKey, iv } = aesEncrypt(message);
const encryptedAESKey = rsaEncrypt(aesKey, receiverPublicKey);
const payload = JSON.stringify({ encryptedMessage, encryptedAESKey, iv });
const stegoPixels = embedLSB(pixels, payload);
```

## Known Limitations

- The current LSB implementation modifies the selected image's compressed/base64 byte stream, not decoded pixel channels. This is a prototype approach and may not produce robust stego images across all formats or image-processing steps.
- Payload extraction has no explicit length header or delimiter. The decrypt screen scans extracted text for the first `{` and last `}`, which can fail on noisy data or corrupted images.
- There is no UI for generating, importing, storing, or managing RSA keys. Public/private keys must be pasted manually.
- No automated unit or integration tests are included.
- No backend, database, authentication, audit trail, or secure key storage is implemented.
- `utils/keys.js` exists but is not currently connected to a screen.
